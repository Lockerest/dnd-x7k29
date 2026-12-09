// Hexblade's Blood Mark: one marked enemy for 3 rounds; her hits on it deal +1d4 (x10) and heal her 20.
import type { Initiative } from './initiative'
import type { Sheet } from './sheet'
import type { Enemy } from './types'

export const BLOOD_MARK = 'Blood Mark'
export const MARK_RANGE = 6
export const MARK_ROUNDS = 3
export const MARK_HEAL = 20

/** The round the mark ends after (outside combat: lasts until the next fight's 3rd round). */
export function markEnd(ini: Initiative | null | undefined): number {
  return (ini?.ph === 'go' ? ini.r : 1) + MARK_ROUNDS - 1
}

/** Whether this hero's mark is on this enemy and still holds (not expired, enemy standing). */
export function marked(c: Sheet, enemyId: string, e: Enemy | undefined, ini: Initiative | null | undefined): boolean {
  if (c.bm !== enemyId || !e || (e.hp as number) <= 0) return false
  return (ini?.ph === 'go' ? ini.r : 1) <= ((c.bmr as number) ?? 0)
}
