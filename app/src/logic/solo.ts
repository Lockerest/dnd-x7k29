// Solo mode helpers: one person plays every hero on the GM's screen while the
// computer plays the monsters. The monster's move texts come from its move set.
import { SKILL_SETS, type SkillRow } from '../data/skillSets'

/** What a monster's move does, from the move set that holds all of its moves (or any set with that move). */
export function moveText(skillNames: string[], name: string, sets: Record<string, SkillRow[]> = SKILL_SETS): string {
  const all = Object.values(sets)
  const own = all.find((rows) => skillNames.every((n) => rows.some((r) => r.name === n)) && rows.some((r) => r.name === name))
  const row = (own ?? all.find((rows) => rows.some((r) => r.name === name)))?.find((r) => r.name === name)
  return row?.text ?? ''
}

/** How long a hero has to pick a reaction: 3.5 s at a real table, 12 s when one person plays everyone. */
export const reactionWindow = (solo: boolean | undefined) => (solo ? 12000 : 3500)
