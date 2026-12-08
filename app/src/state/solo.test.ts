import { describe, expect, it, vi } from 'vitest'
import type { Initiative } from '../logic/initiative'
import type { Sheet } from '../logic/sheet'
import type { Enemy } from '../logic/types'
import { fakeDb } from '../testing/fakeDb'
import { currentTurnKey, soloHeroesStanding } from './initiativeActions'
import { createGameStore, emptyTables, type Tables } from './store'

function setup(t: Partial<Tables>, role: 'gm' | 'player' = 'gm', me = 'gm') {
  const f = fakeDb()
  const timers: (() => unknown)[] = []
  const s = createGameStore(
    () => f.db,
    () => 5,
    () => 0.5,
    (fn) => void timers.push(fn),
  )
  s.getState().connect({ pin: 'p', role, me })
  s.getState().applySnapshot({ ...emptyTables(), maps: { m: { w: 500, h: 400 } }, cur: 'm', ...t })
  return { s, f, timers }
}
const chars: Record<string, Sheet> = { a: { name: 'Lyra', hp: 10, maxHp: 10, st: 10, maxSt: 100, rg: 15, dex: 14 }, b: { name: 'Bram', hp: 10, maxHp: 10, st: 50, maxSt: 100, rg: 15 } }
const enemies: Record<string, Enemy> = { w: { name: 'Wolf', hp: 5, mx: 1, my: 1, ib: 2 } }
const evs = (f: ReturnType<typeof fakeDb>) => f.writes.flatMap((w) => ((w[2] as { ev?: string })?.ev ? [(w[2] as { ev: string }).ev] : []))
const going = (t: number, r = 1): Initiative => ({ ph: 'go', t, r, l: [{ k: 'c:a', v: 9 }, { k: 'e:w', v: 5 }, { k: 'c:b', v: 1 }] })

describe('solo mode', () => {
  it('the GM rolls initiative for heroes too, one by one or all at once', async () => {
    const roll: Initiative = { ph: 'roll', t: 0, r: 1, l: ['c:a', 'c:b', 'e:w'].map((k) => ({ k, v: null })) }
    const { s, f } = setup({ chars, enemies, ini: roll, solo: true })
    await s.getState().rollInitiative(0)
    expect(f.writes.find((w) => w[1] === 'init/l/0')![2]).toEqual({ v: 13 })
    await s.getState().rollMonsters()
    expect(f.writes.filter((w) => w[0] === 'PATCH').map((w) => w[1])).toEqual(['init/l/0', 'init/l/1', 'init/l/2'])
    expect(evs(f)).toContain('Bram rolls initiative: 11')
  })

  it("a monster's turn starts by itself a moment after the turn passes to it", async () => {
    const { s, timers } = setup({ chars, enemies, ini: going(0), solo: true })
    await s.getState().passTurn()
    expect(timers).toHaveLength(1)
    const step = vi.fn()
    s.setState({ soloStep: step })
    await timers[0]!()
    expect(step).toHaveBeenCalled()
    await s.getState().passTurn() // back to a hero: nothing is started
    expect(timers).toHaveLength(1)
    const off = setup({ chars, enemies, ini: going(0) })
    await off.s.getState().passTurn()
    expect(off.timers).toHaveLength(0)
  })

  it('plays the monster, then passes the turn unless it already moved on', async () => {
    const { s, f } = setup({ chars, enemies, ini: going(1), solo: true })
    const auto = vi.fn()
    s.setState({ autoTurn: auto })
    await s.getState().soloStep()
    expect(auto).toHaveBeenCalledWith('w')
    expect(s.getState().tables.ini).toMatchObject({ t: 2 })
    // The GM pressed Next turn while the monster was acting: no second pass.
    const g = setup({ chars, enemies, ini: going(1), solo: true })
    g.s.setState({ autoTurn: async () => void g.s.getState().applySnapshot({ ...g.s.getState().tables, ini: going(2) }) })
    await g.s.getState().soloStep()
    expect(g.s.getState().tables.ini).toMatchObject({ t: 2 })
    expect(f.writes.length).toBeGreaterThan(0)
  })

  it('stops when every hero is down, and does nothing on a hero turn, off, or for a player', async () => {
    const down = { a: { ...chars.a!, hp: 0 }, b: { ...chars.b!, hp: 0 } }
    const { s, f } = setup({ chars: down, enemies, ini: going(1), solo: true })
    const auto = vi.fn()
    s.setState({ autoTurn: auto })
    await s.getState().soloStep()
    expect(evs(f)).toEqual(['Every hero is down. Solo mode stops here.'])
    for (const t of [setup({ chars, enemies: { w: { ...enemies.w!, al: true } }, ini: going(1), solo: true }), setup({ chars, enemies, ini: going(0), solo: true }), setup({ chars, enemies, ini: going(1) }), setup({ chars, enemies, ini: going(1), solo: true }, 'player', 'a'), setup({ chars, enemies, solo: true })]) {
      t.s.setState({ autoTurn: auto })
      await t.s.getState().soloStep()
    }
    expect(auto).not.toHaveBeenCalled()
  })

  it('solo mode switched off, or a new round, while the monster acts: no pass', async () => {
    for (const change of [{ solo: false }, { ini: going(1, 2) }]) {
      const g = setup({ chars, enemies, ini: going(1), solo: true })
      g.s.setState({ autoTurn: async () => void g.s.getState().applySnapshot({ ...g.s.getState().tables, ...change }) })
      await g.s.getState().soloStep()
      expect(g.s.getState().tables.ini).toMatchObject({ t: 1 })
    }
  })

  it('the switch is saved for every screen', async () => {
    const { s, f } = setup({})
    await s.getState().setBoardSetting('solo', true)
    expect(f.writes).toEqual([['PATCH', 'meta', { solo: 1 }]])
  })

  it('whose turn it is', () => {
    expect(currentTurnKey(null)).toBe('')
    expect(currentTurnKey({ ph: 'roll', t: 0, r: 1, l: [{ k: 'c:a', v: 1 }] })).toBe('')
    expect(currentTurnKey({ ph: 'go', t: 0, r: 1, l: [{ k: 'c:a', v: 1 }] })).toBe('c:a')
    expect(currentTurnKey({ ph: 'go', t: 4, r: 1, l: [{ k: 'c:a', v: 1 }] })).toBe('')
  })

  it('a hero counts only while standing and in the turn order', () => {
    expect(soloHeroesStanding(chars, [{ k: 'c:a' }])).toBe(true)
    expect(soloHeroesStanding(chars, [{ k: 'e:w' }])).toBe(false)
    expect(soloHeroesStanding({ a: { ...chars.a!, hp: undefined } }, [{ k: 'c:a' }])).toBe(false)
  })
})
