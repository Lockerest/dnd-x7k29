// Party of 5 (his call, Dec 9): every enemy gets 25% more HP while the switch is on.
// Each sheet carries p5 once scaled, so new enemies, copies and deployed encounters are
// scaled once, and switching back to 4 undoes it.
import type { Enemy } from './types'

export const PARTY5_HP = 1.25

/** The HP changes that bring every enemy in line with the party size. */
export function partyFixes(enemies: Record<string, Enemy>, five: boolean): [string, Record<string, unknown>][] {
  const out: [string, Record<string, unknown>][] = []
  for (const [id, e] of Object.entries(enemies)) {
    const max = Number(e.max) || 0
    if (!max || !!e.p5 === five) continue
    const k = five ? PARTY5_HP : 1 / PARTY5_HP
    const hp = Number(e.hp) || 0
    const nmax = Math.round(max * k)
    out.push([id, { max: nmax, hp: hp >= max ? nmax : Math.round(hp * k), p5: five ? 1 : null }])
  }
  return out
}
