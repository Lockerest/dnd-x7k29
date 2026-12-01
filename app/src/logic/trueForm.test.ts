import { describe, expect, it } from 'vitest'
import { vocationBoard, keyByName } from './abilityBoard'
import { boardIndex, sheetAbilities, type Board } from './board'
import { heroBoard, isGolden, oneDieLess, TRUE_TIER, trueForm } from './trueForm'

describe('oneDieLess', () => {
  it('drops one of the smallest dice', () => {
    expect(oneDieLess('4d8+3d6', '3d8')).toBe('4d8+2d6')
    expect(oneDieLess('7d10')).toBe('6d10')
    expect(oneDieLess('4d8 + 1d6', '', ' + ')).toBe('4d8')
  })
  it('shrinks the die instead when dropping it would fall to the normal damage', () => {
    expect(oneDieLess('4d10', '3d10')).toBe('3d10+1d8')
    expect(oneDieLess('2d4', '1d4')).toBe('2d4')
  })
  it('leaves text that is not dice alone', () => expect(oneDieLess('x')).toBe('x'))
})

describe('trueForm', () => {
  const b = vocationBoard()
  const golden = (n: string) => Object.values(b).find((e) => e.n === `${n} (Golden)`)!
  it('every Golden ability: no HP cost, True name, one die less but more than the normal version', () => {
    const avg = (d = '') => d.split('+').reduce((a, p) => a + ((/(\d+)d(\d+)/.exec(p) && Number(/(\d+)d(\d+)/.exec(p)![1]) * (Number(/(\d+)d(\d+)/.exec(p)![2]) + 1)) || 0) / 2, 0)
    const all = Object.values(b).filter(isGolden)
    expect(all.length).toBe(30)
    for (const e of all) {
      const t = trueForm(e, b[e.gb!])
      expect(t.n).toBe(e.n.replace('(Golden)', '(True)'))
      expect(t.hc).toBeUndefined()
      expect(t.t).not.toMatch(/max HP/)
      expect(t.t).toContain('can harm Izat’al herself')
      if (e.d) {
        expect(avg(t.d), e.n).toBeLessThan(avg(e.d))
        expect(avg(t.d), e.n).toBeGreaterThan(avg(b[e.gb!]!.d))
      }
    }
  })
  it('rewrites the damage in the text, or uses the written-out text for multi-hit ones', () => {
    expect(trueForm(golden('Bulwark Charge')).t).toContain('on a hit 4d8 + 2d6 + STR')
    const rc = trueForm(golden('Rending Combo'))
    expect([rc.d, rc.t]).toEqual(['4d8+4d4', expect.stringContaining('each hit deals 1d8 + 1d4 + STR')])
    expect(trueForm(golden('Grand Illusion')).t).toMatch(/^True form of Grand Illusion\. Needs Grand Illusion equipped\. Same effect/)
  })
  it('falls back to the board text when the ability has no written text', () => {
    const t = trueForm({ n: 'Odd Thing (Golden)', gb: 'x', k: 'atk', d: '3d6', t: 'Golden form of Odd Thing. Needs Odd Thing equipped. Hits for 3d6. Costs 10% of your max HP (never below 1).', hc: 10, sd: 'short' })
    expect(t).toMatchObject({ n: 'Odd Thing (True)', d: '2d6', ic: '⚜️' })
    expect(t.t).toBe('True form of Odd Thing. Needs Odd Thing equipped. Hits for 2d6. Free of Izat’al’s corruption: it costs no HP, and it can harm Izat’al herself.')
    expect(t.sd).toBeUndefined()
    expect(trueForm({ n: 'Blank (Golden)', gb: 'x' }).t).toMatch(/^Free of/)
  })
  it('isGolden: only Golden versions, not bases or Crimson ones', () => {
    expect(isGolden(golden('Twin Fang'))).toBe(true)
    expect(isGolden(b.fighter_rending_combo)).toBe(false)
    expect(isGolden(Object.values(b).find((e) => / \(Crimson\)$/.test(e.n)))).toBe(false)
    expect(isGolden(undefined)).toBe(false)
  })
})

describe('heroBoard and the lookups', () => {
  const b: Board = vocationBoard()
  const key = Object.keys(b).find((k) => b[k]!.n === 'Bulwark Charge (Golden)')!
  const hero = (wt: number) => ({ name: 'A', cls: 'fighter', level: 10, wt, eq: { fighter_bulwark_charge: true, [key]: true } })
  it('below tier 4 nothing changes; at tier 4 Golden abilities are True', () => {
    expect(heroBoard(b, hero(3))).toBe(b)
    expect(heroBoard(b, hero(TRUE_TIER))[key]!.n).toBe('Bulwark Charge (True)')
    expect(heroBoard(b, hero(TRUE_TIER)).fighter_bulwark_charge).toBe(b.fighter_bulwark_charge)
  })
  it('the sheet lists the True name, which the index knows (attack dice, no HP cost) and the icon finds', () => {
    const names = sheetAbilities(hero(4) as never, b, false).map((a) => a[0])
    expect(names).toContain('Bulwark Charge (True)')
    expect(sheetAbilities(hero(2) as never, b, false).map((a) => a[0])).toContain('Bulwark Charge (Golden)')
    const ix = boardIndex(b)
    expect(ix.attack['Bulwark Charge (True)']!.d).toBe('4d8+2d6')
    expect(ix.hpCost['Bulwark Charge (True)']).toBeUndefined()
    expect(ix.hpCost['Bulwark Charge (Golden)']).toBe(15)
    expect(keyByName(b)['Bulwark Charge (True)']).toBe(key)
  })
})
