// Status conditions on heroes (slowed, poisoned, rotting...): read from a monster move's text when a
// hero fails its save (or is hit by a move that inflicts them), counted down at each new round,
// and drawn on the map with a small animation. Prone and stunned keep their own flags (pr, stn).

export type CondKey = 'slowed' | 'poisoned' | 'restrained' | 'frightened' | 'blinded' | 'silenced' | 'rotting' | 'burning' | 'staggered'

/** Rounds left for each condition: kept through the next round start, gone at the one after it reaches 0. */
export type Conds = Partial<Record<CondKey, number>>

export type CondInfo = { k: CondKey; label: string; what: string }

export const CONDS: CondInfo[] = [
  { k: 'slowed', label: 'Slowed', what: 'half speed' },
  { k: 'poisoned', label: 'Poisoned', what: 'disadvantage on attacks' },
  { k: 'restrained', label: 'Restrained', what: 'speed 0' },
  { k: 'frightened', label: 'Frightened', what: 'disadvantage on attacks' },
  { k: 'blinded', label: 'Blinded', what: 'disadvantage on attacks' },
  { k: 'silenced', label: 'Silenced', what: 'no spells' },
  { k: 'rotting', label: 'Rotting', what: '1d6 each round, no healing' },
  { k: 'burning', label: 'Burning', what: '1d6 each round' },
  { k: 'staggered', label: 'Staggered', what: '1 action, no reactions' },
]

const WORDS: [CondKey | 'prone', RegExp][] = [
  ['slowed', /\bslow(ed|s)?\b/i],
  ['poisoned', /\bpoisoned\b/i],
  ['restrained', /restrain|grabbed|grappled|caged|\bstuck\b/i],
  ['frightened', /frighten/i],
  ['blinded', /\bblind/i],
  ['silenced', /silenc/i],
  ['rotting', /\bRotting\b/],
  ['burning', /\bburning\s+\d*d\d/i],
  ['staggered', /\bstagger/i],
  ['prone', /\bprone\b/i],
]

/** Rounds for a hold that lasts until the hero breaks free (the GM removes it then). */
export const FREE = 9

/** The conditions a clause inflicts ("prone" included) and for how many rounds (2 if it says 2 turns/rounds). */
export function condsIn(clause: string): { list: (CondKey | 'prone')[]; n: number } {
  // "not prone", "no push" and the like are what a success avoids, not what a fail gives.
  const c = clause.replace(/\b(not|no|never|can't|can’t)\s+\w+/gi, '').replace(/\b(a|an)\s[\w ]{0,30}hero (gets|has)\b[^.;]*/gi, '')
  const list = WORDS.filter(([, re]) => re.test(c)).map(([k]) => k)
  // Held until they break free: it stays until the GM takes it off.
  if (/break (free|out)|until they pass/i.test(c)) return { list, n: FREE }
  const m = /\b(2|3|two|three)\s+(turns|rounds)\b/i.exec(c)
  const n = m ? ({ '2': 2, '3': 3, two: 2, three: 3 } as Record<string, number>)[m[1]!.toLowerCase()]! : 1
  return { list, n }
}

/** What failing the move's save gives: the words between the save and what a success does. */
export function failClause(text: string): string {
  const m = /\b(STR|DEX|CON|INT|WIS|CHA)\s+save/i.exec(text)
  if (!m) return ''
  const seg = text.slice(m.index, m.index + 200)
  const cut = /(success|a save\b|save =|; save|beat it|resists?\b)/i.exec(seg.slice(8))
  return cut ? seg.slice(0, cut.index + 8) : seg
}

/** What a plain hit gives: the sentence that says "On a hit". */
export function hitClause(text: string): string {
  const m = /on a hit[^.]*\./i.exec(text)
  return m ? m[0] : ''
}

/** The sheet change for new conditions (prone sets pr) and the log words ("slowed, prone"). */
export function inflict(cd: Conds | null | undefined, list: (CondKey | 'prone')[], n: number): [Record<string, unknown>, string] {
  const next: Conds = { ...(cd || {}) }
  const p: Record<string, unknown> = {}
  for (const k of list) {
    if (k === 'prone') p.pr = true
    else next[k] = Math.max(next[k] ?? 0, n)
  }
  if (list.some((k) => k !== 'prone')) p.cd = next
  return [p, list.map((k) => (k === 'prone' ? 'prone' : CONDS.find((x) => x.k === k)!.label.toLowerCase())).join(', ')]
}

/** A new round: each condition counts down; the ones at 0 end. Returns the new map (null when empty) and what ended. */
export function tickConds(cd: Conds | null | undefined): { cd: Conds | null; ended: CondKey[] } {
  const next: Conds = {}
  const ended: CondKey[] = []
  for (const [k, v] of Object.entries(cd || {}) as [CondKey, number][]) {
    if (v > 0) next[k] = v - 1
    else ended.push(k)
  }
  return { cd: Object.keys(next).length ? next : null, ended }
}

export const has = (c: { cd?: unknown }, k: CondKey) => (c.cd as Conds | null | undefined)?.[k] != null

/** Why this hero attacks at disadvantage, or "". */
export function attackPenalty(c: { cd?: unknown }): string {
  return (['poisoned', 'frightened', 'blinded'] as CondKey[]).filter((k) => has(c, k)).join(', ')
}

/** Pills for the sheet: "Slowed · half speed". */
export function condPills(c: { cd?: unknown }): string[] {
  const cd = c.cd as Conds
  return CONDS.filter((x) => has(c, x.k)).map((x) => `${x.label} · ${x.what}${cd[x.k]! >= FREE ? ' · until free' : ''}`)
}

/** Damage-over-time conditions still on the hero after the round's countdown. */
export const dots = (cd: Conds | null | undefined) => (['rotting', 'burning'] as CondKey[]).filter((k) => cd?.[k] != null)

/** GM: put a condition on (1 round) or take it off by hand. */
export function setCond(c: { cd?: unknown }, k: CondKey, on: boolean): [Record<string, unknown>, string] {
  const label = CONDS.find((x) => x.k === k)!.label
  if (on) return [{ cd: { ...((c.cd as Conds) || {}), [k]: 1 } }, `${label} (GM)`]
  const next = { ...((c.cd as Conds) || {}) }
  delete next[k]
  return [{ cd: Object.keys(next).length ? next : null }, `No longer ${label.toLowerCase()}`]
}
