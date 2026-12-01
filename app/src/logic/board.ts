// The ability board (what each class can equip) and what a sheet's abilities are,
// as the live page works them out: defBoard, applyBoard, eqIds, ABS, parryMode.
import { heroBoard, isGolden, trueForm } from './trueForm'
import { COMMON_ABILITIES, DEFAULT_BOARD_EXTRAS, PARRY, type SheetAbility } from '../data/abilities'
import { CLASSES, NEW_CLASSES } from '../data/classes'
import { ABILITY_DAMAGE, ABILITY_HEAL } from '../data/rules'
import { slug } from './text'
import type { Character } from './types'

/**
 * One board ability. n name, c table cost, l minimum level, v vocation ("any" or a
 * class), k kind (atk, heal, util, check), d dice, r range, a auto-hit, b bonus,
 * t text, sd short text, ic icon, hc % of max HP it also costs, gb the ability a
 * Golden version needs, ch chained.
 */
export type BoardEntry = {
  n: string
  c?: number | string
  l?: number
  v?: string
  k?: string
  d?: string
  r?: number | string
  a?: number
  b?: string
  t?: string
  sd?: string
  ic?: string
  hc?: number | string
  gb?: string
  ch?: number
  [k: string]: unknown
}
export type Board = Record<string, BoardEntry>

/** The board a table uses before the GM saves one: three class abilities each, plus a few extras. */
export function defaultBoard(): Board {
  const b: Board = {}
  for (const [cls, v] of Object.entries(CLASSES).filter(([c]) => !NEW_CLASSES.includes(c)))
    for (const a of v.abilities) {
      const n = a.name
      const e: BoardEntry = { n, c: a.cost, l: 1, v: cls, k: 'util', d: '', r: 0, a: 0, b: '', t: a.text }
      const dmg = ABILITY_DAMAGE[n]
      const heal = ABILITY_HEAL[n]
      if (dmg) Object.assign(e, { k: 'atk', d: dmg.dice, r: dmg.range, a: dmg.autoHit ? 1 : 0 })
      else if (heal) Object.assign(e, { k: 'heal', d: heal.dice, b: n === 'Second Wind' ? 'level' : 'int' })
      else if (n === 'Garrote') Object.assign(e, { k: 'check', b: 'dex' })
      b[`${cls}_${slug(n)}`] = e
    }
  for (const [v, n, c, l, k, d, r, a, bb, t] of DEFAULT_BOARD_EXTRAS) b[`${v}_${slug(n)}`] = { n, c, l, v, k, d, r, a, b: bb, t }
  return b
}

/**
 * Board keys renamed since tables were saved: the Thief became the Assassin (its class id
 * stays "thief" so saved heroes keep working) and its Pilfer became Garrote.
 */
export const RENAMED_KEYS: Record<string, string> = { thief_pilfer: 'thief_garrote' }

/**
 * Board entries the 1.45.0 balance pass changed: [old values, new values]. A saved entry that still
 * holds the old values takes the new ones; one the GM changed by hand is left alone.
 */
export const REBALANCED: Record<string, [from: Partial<BoardEntry>, to: Partial<BoardEntry>]> = {
  archer_piercing_shot: [{ c: 2 }, { c: 1 }],
  mage_firebolt: [{ d: '2d10' }, { d: '2d8', t: '2d8 fire, ranged' }],
  mage_ember_burst: [{ d: '6d6' }, { d: '4d6', t: '15 ft radius, 4d6 fire, DEX half' }],
  thief_backstab: [{ t: '+2d6 with advantage or ally adjacent' }, { t: '3d6; Sneak Attack adds its dice with advantage or an ally adjacent' }],
  warrior_guard_break: [{ c: 3 }, { c: 2 }],
  sorcerer_tempest_lances: [{ c: 4 }, { c: 3 }],
}

const stale = (e: BoardEntry | undefined, from: Partial<BoardEntry>) => !!e && Object.entries(from).every(([k, v]) => String(e[k]) === String(v))

/** A saved board with renamed abilities swapped for their new default entries (in the same place) and old balance numbers updated. */
export function upgradeBoard(b: Board): Board {
  const renamed = Object.keys(RENAMED_KEYS).some((k) => b[k])
  const rebalanced = Object.entries(REBALANCED).filter(([k, [from]]) => stale(b[k], from))
  if (!renamed && !rebalanced.length) return b
  const fresh = defaultBoard()
  const out: Board = {}
  for (const [k, e] of Object.entries(b)) {
    const nk = RENAMED_KEYS[k]
    if (!nk) out[k] = e
    else if (!b[nk]) out[nk] = fresh[nk]!
  }
  for (const [k, [, to]] of rebalanced) out[k] = { ...out[k]!, ...to }
  return out
}

/** A hero's equipped keys (eq) with renamed abilities under their new keys, or null when nothing changed. */
export function upgradeEquip(eq: unknown): Record<string, true> | null {
  if (!eq || typeof eq !== 'object' || !Object.keys(eq).some((k) => RENAMED_KEYS[k])) return null
  return Object.fromEntries(Object.keys(eq).map((k) => [RENAMED_KEYS[k] ?? k, true]))
}

/** The saved board (upgraded), or the default one when the table has none. */
export const boardOrDefault = (b: Board | null | undefined): Board => (b && Object.keys(b).length ? upgradeBoard(b) : defaultBoard())

/** What each ability name does, looked up by name (the live page's AD, HEAL, CHK and HC). */
export type BoardIndex = {
  attack: Record<string, { r: number; d: string; t: number }>
  heal: Record<string, { d: string; b: string }>
  check: Record<string, { b: string }>
  hpCost: Record<string, number>
}

export function boardIndex(board: Board): BoardIndex {
  const ix: BoardIndex = { attack: {}, heal: {}, check: {}, hpCost: {} }
  for (const e of Object.values(board)) {
    if (!e || !e.n) continue
    // A Golden ability is also looked up by its True name (heroes whose weapon is at tier 4).
    for (const x of isGolden(e) ? [e, trueForm(e, board[e.gb!])] : [e]) {
      if (Number(x.hc) > 0) ix.hpCost[x.n] = Number(x.hc)
      if (x.k === 'atk') ix.attack[x.n] = { r: Number(x.r) || 1, d: x.d || '1d6', t: x.a ? 1 : 0 }
      else if (x.k === 'heal') ix.heal[x.n] = { d: x.d || '1d6', b: x.b || '' }
      else if (x.k === 'check') ix.check[x.n] = { b: x.b || 'dex' }
    }
  }
  return ix
}

/** Words players don't see until the GM says so. "-" means none; missing means the default list. */
export const DEFAULT_SPOILERS = 'altar,altars,bonfire,bonfires,revive,revives,revived,revival,curse,cursed,golden,attune,attuned,attunement,attunements,crystal,crystals'

export function spoilerList(sp: string | null | undefined): string[] {
  const t = sp == null ? DEFAULT_SPOILERS : sp
  return t === '-'
    ? []
    : t
        .split(',')
        .map((x) => x.trim().toLowerCase())
        .filter(Boolean)
}

/** Golden abilities are hidden from players while "golden" is a spoiler. */
/** Where a clause ends: punctuation between parts of a sentence. */
const CLAUSE = /[.,;:!?()\n]/

/**
 * A text split into plain and hidden parts. Each hidden word (whole words, any case) hides,
 * with `clause`, the whole clause around it ("Once per altar rest" in "Once per altar rest, drop to 1 HP").
 */
export function spoilerParts(text: string, words: string[], clause = false): { t: string; hide: boolean }[] {
  if (!words.length || !text) return text ? [{ t: text, hide: false }] : []
  const re = new RegExp(
    `\\b(${[...words]
      .sort((a, b) => b.length - a.length)
      .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|')})\\b`,
    'gi',
  )
  const spans: [number, number][] = []
  for (const m of text.matchAll(re)) {
    let a = m.index
    let b = a + m[0].length
    if (clause) {
      while (a > 0 && !CLAUSE.test(text[a - 1]!)) a--
      while (text[a] === ' ') a++
      while (b < text.length && !CLAUSE.test(text[b]!)) b++
    }
    const last = spans.at(-1)
    if (last && a <= last[1]) last[1] = Math.max(last[1], b)
    else spans.push([a, b])
  }
  const out: { t: string; hide: boolean }[] = []
  let i = 0
  for (const [a, b] of spans) {
    if (a > i) out.push({ t: text.slice(i, a), hide: false })
    out.push({ t: text.slice(a, b), hide: true })
    i = b
  }
  if (i < text.length) out.push({ t: text.slice(i), hide: false })
  return out
}

export const goldenHidden = (dm: boolean, sp: string | null | undefined) => !dm && spoilerList(sp).includes('golden')

/** Ability slots: level + 2, at most 6. */
export const slotsOf = (c: Character) => Math.min(6, (c.level || 1) + 2)

/**
 * Equipped board keys: the chosen ones (eq), or else the first unlocked ones for
 * the class. A Golden version only counts with its base ability equipped.
 */
export function equippedIds(c: Character & { eq?: unknown }, board: Board, hideGolden: boolean): string[] {
  let L: string[]
  if (c.eq && typeof c.eq === 'object') L = Object.keys(c.eq).map((k) => RENAMED_KEYS[k] ?? k).filter((k) => board[k])
  else
    L = Object.keys(board)
      .filter((k) => {
        const e = board[k]!
        return (e.v === 'any' || e.v === c.cls) && (e.l || 1) <= (c.level || 1)
      })
      .sort((a, b) => (board[a]!.l || 1) - (board[b]!.l || 1))
      .slice(0, slotsOf(c))
  const S = new Set(L)
  return L.filter((k) => (!board[k]!.gb || S.has(board[k]!.gb!)) && !(hideGolden && board[k]!.gb))
}

/** Golden abilities kept without their slot (attuned), up to the character's attunement count. */
export function attunedSet(c: Character & { at?: unknown; atn?: unknown }, board: Board): string[] {
  return Object.keys((c.at as object) || {})
    .filter((k) => board[k] && board[k].gb)
    .slice(0, Number(c.atn) || 0)
}

/** How a character may parry: "n" normal, "d" with disadvantage, "" not at all. */
export function parryMode(c: (Character & { pw?: string; shield?: unknown }) | null | undefined): '' | 'n' | 'd' {
  if (!c || c.pw === 'x') return ''
  if (c.shield) return 'n'
  if (c.pw === 'd') return 'd'
  if (c.pw === 'n') return 'n'
  return ['fighter', 'warrior', 'spearhand', 'thief', 'trickster', 'hexblade', 'duelist'].includes(c.cls as string) ? 'n' : ''
}

/** The GM's parry setting, in the order the button cycles through. */
export const PARRY_SETTINGS = ['', 'n', 'd', 'x'] as const
export const PARRY_LABELS: Record<string, string> = { '': 'class default', n: 'normal', d: 'disadvantage', x: 'never' }

/** Everything on a sheet's ability list: Dodge Roll, Parry if allowed, then the equipped abilities. */
/** Defier's Rules: one free Dodge each round, then 20, 30, 40... stamina (n = dodges since the hero's last turn). */
export const dodgeBase = (n: number) => (n > 0 ? n + 1 : 0)
/** Defier's Rules parry prices (table units): a parry alone, or a parry with a counter-attack. */
export const PARRY_BASE = 1.5
export const PARRY_COUNTER_BASE = 2.5

export function sheetAbilities(c: Character & { eq?: unknown; pw?: string; shield?: unknown }, board: Board, hideGolden: boolean, mb = false): SheetAbility[] {
  const hb = heroBoard(board, c)
  const eq = equippedIds(c, board, hideGolden).map((k): SheetAbility => {
    const e = hb[k]!
    return [e.n, Number(e.c) || 0, e.t || '', '']
  })
  // Defier's Rules prices: the next Dodge (free once a round, then climbing) and a parry alone.
  const priced = (x: SheetAbility, cost: number): SheetAbility => (mb ? [x[0], cost, x[2], x[3]] : x)
  const dodges = Number((c as { dgn?: unknown }).dgn) || 0
  return [...COMMON_ABILITIES.map((x) => priced(x, dodgeBase(dodges))), ...(parryMode(c) ? [priced(PARRY, PARRY_BASE)] : []), ...eq]
}
