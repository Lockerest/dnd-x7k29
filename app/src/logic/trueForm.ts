// True Form (1.44.0): when a hero's weapon reaches tier 4 (Xibalba has fallen), the weapon shows
// its true form and every Golden ability becomes a True one: free of Izat'al's corruption (no HP
// cost, and it can harm Izat'al herself), the same higher stamina cost, and about one die less
// damage than the Golden form (still more than the normal version). The Hexblade's Crimson
// versions are her own and never change.
import { ABILITY_TEXTS } from '../data/abilityTexts'
import { weaponTier } from '../data/gear'
import type { Board, BoardEntry } from './board'

/** The weapon tier where Golden abilities take their True form. */
export const TRUE_TIER = 4

const GOLDEN = / \(Golden\)$/
const STEPS = [4, 6, 8, 10, 12]

type Dice = { n: number; s: number }[]
const parse = (d: string): Dice =>
  d
    .replace(/\s+/g, '')
    .split('+')
    .map((p) => /^(\d+)d(\d+)$/.exec(p))
    .filter((m): m is RegExpExecArray => !!m)
    .map((m) => ({ n: Number(m[1]), s: Number(m[2]) }))
const avg = (d: Dice) => d.reduce((a, g) => a + (g.n * (g.s + 1)) / 2, 0)
const fmt = (d: Dice, sep: string) => {
  const m = new Map<number, number>()
  for (const g of d) if (g.n > 0) m.set(g.s, (m.get(g.s) ?? 0) + g.n)
  return [...m.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([s, n]) => `${n}d${s}`)
    .join(sep)
}

/**
 * One die less than the Golden dice: one of the smallest dice goes ("4d8+3d6" -> "4d8+2d6"). When that
 * would fall to the normal version's damage, that die only shrinks one size instead ("4d10" -> "3d10+1d8").
 */
export function oneDieLess(golden: string, normal = '', sep = '+'): string {
  const g = parse(golden)
  if (!g.length) return golden
  const i = g.reduce((b, x, j) => (x.s < g[b]!.s ? j : b), 0)
  const less = g.map((x, j) => (j === i ? { ...x, n: x.n - 1 } : x))
  if (avg(less) > avg(parse(normal))) return fmt(less, sep)
  const s = g[i]!.s
  const k = STEPS.indexOf(s)
  return fmt([...less, { n: 1, s: k > 0 ? STEPS[k - 1]! : s }], sep)
}

/** Abilities whose Golden text counts dice per hit: their True numbers and text, written out. */
const WRITTEN: Record<string, { d: string; t: string }> = {
  'Rending Combo': {
    d: '4d8+4d4',
    t: 'Attack: four swings at one adjacent enemy, each rolled to hit separately; each hit deals 1d8 + 1d4 + STR. Each swing can be dodged or parried on its own; the rest stop if the target dies.',
  },
  'Tempest Lances': {
    d: '4d8',
    t: 'Range 8: four lances at one enemy, any mix of elements, each rolled to hit separately; each hit deals 1d8 + INT.',
  },
  'Sigil Volley': {
    d: '4d8+4d4',
    t: 'Range 8: four arrows at one enemy, each rolled to hit separately; each hit deals 1d8 + 1d4 + DEX.',
  },
  'Twin Fang': { d: '4d8', t: 'Two attack rolls, adjacent: broadsword 3d8 + DEX, dagger 1d8 + DEX.' },
}

const COST = /\s*Costs \d+% of (?:your )?max HP[^.(]*(?:\([^)]*\))?\.?/g
const FREE = ' Free of Izat’al’s corruption: it costs no HP, and it can harm Izat’al herself.'

/** The True form of a Golden board entry (base = its normal version, for the damage floor). */
export function trueForm(e: BoardEntry, base?: BoardEntry): BoardEntry {
  const name = e.n.replace(GOLDEN, '')
  const head = `True form of ${name}. Needs ${name} equipped.`
  const w = WRITTEN[name]
  let d = e.d || ''
  let t: string
  if (w) {
    d = w.d
    t = `${head} ${w.t}`
  } else {
    const src = (ABILITY_TEXTS[e.n] ?? e.t ?? '').replace(COST, '').trim()
    t = src.replace(/^Golden form of [^.]*\.\s*(?:Needs [^.]*equipped\.)?\s*/, `${head} `).trim()
    if (d) {
      const less = oneDieLess(d, base?.d)
      const pat = new RegExp(
        parse(d)
          .map((x) => `${x.n}d${x.s}`)
          .join('\\s*\\+\\s*'),
      )
      t = t.replace(pat, oneDieLess(d, base?.d, ' + '))
      d = less
    }
  }
  const out: BoardEntry = { ...e, n: `${name} (True)`, d, t: (t + FREE).trim(), ic: '⚜️' }
  delete out.hc
  delete out.sd
  return out
}

/** A Golden board entry (not Crimson, not a base ability). */
export const isGolden = (e: BoardEntry | undefined): e is BoardEntry => !!e && !!e.gb && GOLDEN.test(String(e.n))

/** The board as one hero sees it: once their weapon reaches tier 4, their Golden abilities are True ones. */
export function heroBoard(board: Board, c: object): Board {
  if (weaponTier(c).t < TRUE_TIER) return board
  const out: Board = { ...board }
  for (const [k, e] of Object.entries(board)) if (isGolden(e)) out[k] = trueForm(e, board[e.gb!])
  return out
}
