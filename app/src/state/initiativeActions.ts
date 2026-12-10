// Initiative actions for the game store: starting, rolling, beginning and ending
// combat, and passing turns. The rules are in logic/initiative.ts.
import type { Db } from '../db/client'
import {
  allRolled,
  beginCombat,
  canEndTurn,
  heroInitiativeBonus,
  monsterInitiative,
  nextTurn,
  startInitiative,
  turnLine,
  unitOf,
  type Initiative,
} from '../logic/initiative'
import { approvedIds } from '../logic/characters'
import type { Sheet } from '../logic/sheet'
import { liveMapId, nextRound, type Maps } from '../logic/table'
import { roundDots } from './conditionTicks'
import type { Timers } from './sheetActions'
import type { GameState } from './store'

export type InitiativeActions = {
  /** GM: everyone rolls initiative (combat pauses until it begins). */
  startInitiative: () => Promise<void>
  /** Rolls unit i's initiative: a player their own hero (shared dice), the GM any unit. */
  rollInitiative: (i: number) => Promise<void>
  /** GM: rolls every monster that has not rolled yet (in solo mode, every hero too). */
  rollMonsters: () => Promise<void>
  /** GM: once everyone has rolled, sorts the order and starts combat. */
  beginCombat: () => Promise<void>
  /** The GM passes the turn; a player ends their own turn (not the round's last). */
  passTurn: () => Promise<void>
  /** GM: clears the turn order and ends combat. */
  endCombat: () => Promise<void>
  /** Solo mode: plays the monster whose turn it is, then passes the turn (stops on a hero's turn). */
  soloStep: () => Promise<void>
}

type Get = () => GameState
type Set_ = (p: Partial<GameState>) => void
type Save = (f: (d: Db) => Promise<unknown>) => Promise<void>

export function initiativeActions(get: Get, set: Set_, save: Save, rand: () => number, later: Timers): InitiativeActions {
  const state = () => {
    const { tables } = get()
    return { tables, chars: tables.chars as Record<string, Sheet>, enemies: tables.enemies, ini: tables.ini as Initiative | null }
  }
  const setIni = (ini: Initiative | null, combat?: boolean) => set({ tables: { ...get().tables, ini, ...(combat === undefined ? {} : { combat }) } })

  const setRoll = async (i: number, v: number) => {
    const ini = state().ini!
    setIni({ ...ini, l: ini.l.map((u, j) => (j === i ? { ...u, v } : u)) })
    await save((d) => d.patch(`init/l/${i}`, { v }))
  }

  /** Solo mode: a monster's turn starts by itself a moment after the turn passes to it. */
  /** A monster whose turn starts gets its actions and movement back. */
  const freshTurn = async (k: string) => {
    const e = k.startsWith('e:') ? get().tables.enemies[k.slice(2)] : undefined
    if (e && (e.used || e.mvd)) await get().updateEnemy(k.slice(2), { used: 0, mvd: 0 })
  }
  const soloNext = () => {
    const { tables, dm } = get()
    if (!dm || !tables.solo || currentTurnKey(tables.ini as Initiative | null)[0] !== 'e') return
    later(() => void get().soloStep(), 1200)
  }

  return {
    soloStep: async () => {
      const { tables, dm } = get()
      const ini = tables.ini as Initiative
      const k = currentTurnKey(ini)
      if (!dm || !tables.solo || k[0] !== 'e' || tables.enemies[k.slice(2)]?.al) return
      // Nobody left to fight: stop instead of passing turns between monsters forever.
      if (!soloHeroesStanding(tables.chars as Record<string, Sheet>, ini.l)) return void (await get().log('Every hero is down. Solo mode stops here.'))
      await get().autoTurn(k.slice(2))
      // Only pass if the turn is still this monster's (the GM may have pressed Next turn meanwhile).
      const now = get().tables.ini as Initiative
      if (get().tables.solo && currentTurnKey(now) === k && now.r === ini.r) await get().passTurn()
    },

    startInitiative: async () => {
      const { tables, chars, enemies } = state()
      const ini = startInitiative(chars, enemies, liveMapId(tables.maps as Maps, tables.cur))
      setIni(ini, false)
      await save((d) => d.put('init', ini))
      await save((d) => d.put('combat', false))
      await get().log('Initiative! Everyone roll to see who goes first.')
    },

    rollInitiative: async (i) => {
      const { chars, enemies, ini } = state()
      const { dm, session } = get()
      if (!ini || ini.ph !== 'roll') return
      const u = ini.l[i]
      const t = u && u.v == null ? unitOf(chars, enemies, u.k) : null
      if (!t) return
      if (t.e) {
        if (!dm) return
        await setRoll(i, monsterInitiative(t.o, rand))
        return get().log(`${t.o.name} rolls initiative`)
      }
      // The GM can roll for any hero (an absent player, or solo mode).
      if (u!.k !== `c:${session?.me}` && !dm) return
      const bonus = heroInitiativeBonus(t.o)
      const [r] = await get().roll([20], bonus)
      await setRoll(i, r! + bonus)
      await get().log(`${t.o.name} rolls initiative: ${r! + bonus}`)
    },

    rollMonsters: async () => {
      const { chars, enemies, ini } = state()
      if (!ini) return
      for (let i = 0; i < ini.l.length; i++) {
        const t = unitOf(chars, enemies, ini.l[i]!.k)
        if (!t || ini.l[i]!.v != null) continue
        if (t.e) await setRoll(i, monsterInitiative(t.o, rand))
        else if (get().tables.solo) {
          const v = 1 + Math.floor(rand() * 20) + heroInitiativeBonus(t.o)
          await setRoll(i, v)
          await get().log(`${t.o.name} rolls initiative: ${v}`)
        }
      }
    },

    beginCombat: async () => {
      const { chars, enemies, ini } = state()
      if (!ini || ini.ph !== 'roll' || !allRolled(ini, chars, enemies)) return
      // The first boss in sight gets its intro half a second later.
      later(() => get().introBosses(), 500)
      const next = beginCombat(ini, chars, enemies, rand)
      setIni(next, true)
      await save((d) => d.put('init', next))
      await save((d) => d.put('combat', true))
      if (next.l[0]) await freshTurn(next.l[0].k)
      const u0 = next.l[0] && unitOf(chars, enemies, next.l[0].k)
      await get().log(`Combat begins! ${u0 ? `${u0.o.name} goes first.` : ''}`)
      soloNext()
    },

    passTurn: async () => {
      const { chars, enemies, ini } = state()
      const { dm, session } = get()
      if (!ini || ini.ph !== 'go') return
      if (!dm && !canEndTurn(ini, session?.me ?? '', false)) return
      const { ini: next, wrapped } = nextTurn(ini, chars, enemies)
      if (wrapped) {
        // A new round: everyone's start of turn, and staggered monsters recover.
        const r = nextRound(chars, enemies)
        for (const [id, p, m] of r.heroes) await get().updateCharacter(id, p, m)
        for (const [id, p] of r.monsters) await get().updateEnemy(id, p)
        await roundDots(get, r.heroes.map((h) => h[0]))
      }
      setIni(next)
      await save((d) => d.put('init', next))
      await freshTurn(next.l[next.t]!.k)
      const u = unitOf(get().tables.chars as Record<string, Sheet>, get().tables.enemies, next.l[next.t]!.k)
      if (u) await get().log(turnLine(next, wrapped, u.o.name as string))
      soloNext()
    },

    endCombat: async () => {
      setIni(null, false)
      await save((d) => d.del('init'))
      await save((d) => d.put('combat', false))
      await get().log('Combat ends')
    },
  }
}

/** Solo mode keeps going while at least one hero is still standing. */
export const soloHeroesStanding = (chars: Record<string, Sheet>, order: { k: string }[]) =>
  approvedIds(chars).some((i) => (Number(chars[i]!.hp) || 0) > 0 && order.some((u) => u.k === `c:${i}`))

/** The unit whose turn it is during combat ("" before combat or with no turn order). */
export const currentTurnKey = (ini: Initiative | null) => (ini && ini.ph === 'go' ? (ini.l[ini.t]?.k ?? '') : '')
