// Climbing (1.44.0), Dragon's Dogma style, only on creatures 3x3 or bigger. The climb is one roll:
// d20 + STR or DEX (the better one) + proficiency, against 10 + the creature's attack bonus. Beat it
// and you climb on cleanly; miss and you still get on, but its spikes, scales or flailing hurt you:
// 1d6 for every 5 points you missed by (up to 3d6). Holding on costs 40 stamina a round (it drains
// you, it can only reach you with area attacks, and it attacks at disadvantage); from on top your
// attacks against it have advantage.
import { mod, proficiency } from './stats'
import type { Character } from './types'

/** Smallest creature a hero can climb (3x3). */
export const CLIMB_SIZE = 3

/** Where to climb, by name (the first that starts the creature's name wins); null = can't be climbed. */
export const CLIMB_SPOTS: [name: string, spot: string | null, minSize?: number][] = [
  ['Arachne', 'the spider body, up to the woman on top.'],
  ['Kernunos', 'the horse back, up to the wound in his chest.'],
  ['The Nameless King', 'only while he rides Shōryū: climb the dragon to reach him. On foot he can’t be climbed.', 4],
  ["Odi'ram", 'his burning back, up to the crown. He isn’t meant to be climbed: at the start of each of your turns on him you gain 1 Ember and take 1d6 fire (on top of the stamina).'],
  ['Xibalba', 'her spined back, up to the neck. Holding on counts as anchored: her pulls can’t move you.'],
  ["Izat'al", 'her back, up to the heads.'],
  ['Iniha Yunvra', 'her spider back.'],
  ['Cadmus, the Throne Awake', 'the throne of flesh itself; everything on it grabs at you.'],
  ['Cadmus', null],
  ['The Corrupted Idol', 'the bone beast, up to the woman on top.'],
  ['Alithrax', 'the dragon’s back, up to the neck.'],
  ['Insomnia Beast', 'its back; easiest while it still sleeps.'],
  ['Nightmare Aberration', 'up to its red eye clusters.'],
  ['Bulette', 'its armoured crest. When it burrows, everyone on it is thrown off (1d6, prone).'],
  ['Oakendryad', 'the trunk, up to the flower heart.'],
  ['Cockatrice', 'its back; stay clear of the tail.'],
  ['Dire Jackalope', 'the fur and antlers.'],
  ['The Wailing Matron', 'up to her long neck.'],
  ['Vilefang Basilisk', 'behind the hood.'],
  ['The Caldera Horror', 'up to the Shoulder Face.'],
  ['The Immortal General', 'his war beast, not him.'],
  ['Draconian Terror', 'its back, up to the neck.'],
  ['The Drider Exile', 'its spider back.'],
  ['Desidia', null],
  ['Aldrich', null],
  ['Tenjin', null],
  ['Knight of the Gravid Moon', null],
  ['Yesod', null],
  ['Tiferet', null],
  ['Zarael', null],
]

export type ClimbInfo = { ok: boolean; spot?: string; dc: number }

/** Whether a creature can be climbed, where, and the climb's DC. */
export function climbInfo(e: { name?: string; sz?: number; ab?: number }): ClimbInfo {
  const dc = 10 + (e.ab ?? 4)
  const size = e.sz || 1
  if (size < CLIMB_SIZE) return { ok: false, dc }
  const name = String(e.name ?? '')
  const hit = CLIMB_SPOTS.find(([n]) => name.startsWith(n))
  if (!hit) return { ok: true, dc }
  const [, spot, min] = hit
  if (spot === null || size < (min ?? 0)) return { ok: false, dc }
  return { ok: true, spot, dc }
}

/** The hero's climb bonus: STR or DEX (the better one) + proficiency. */
export const climbBonus = (c: Character) => Math.max(mod(c.str), mod(c.dex)) + proficiency(c)

/** How many d6 a climb hurts: none on a success, 1 per 5 points missed (up to 3). */
export const climbHurt = (total: number, dc: number) => (total >= dc ? 0 : Math.min(3, Math.ceil((dc - total) / 5)))

/** The climbing rule, as the action menu explains it. */
export const climbNote = (i: ClimbInfo) =>
  `Climb: d20 + STR or DEX + proficiency vs ${i.dc}. Miss it and you still get on, but take 1d6 per 5 points missed (up to 3d6). Holding on costs 40 St a round; on top you attack it with advantage and it can only reach you with area attacks.${i.spot ? ` Climb spot: ${i.spot}` : ''}`
