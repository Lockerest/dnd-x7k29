// Rotting and burning hurt at the start of each round (1d6 x10 each, after the countdown).
import { SC } from '../data/rules'
import { dots, type Conds } from '../logic/conditions'
import { clamp } from '../logic/stats'
import type { GameState } from './store'

export async function roundDots(get: () => GameState, ids: string[]) {
  for (const id of ids) {
    for (const k of dots(get().tables.chars[id]?.cd as Conds | null)) {
      const c = get().tables.chars[id]!
      if ((c.hp as number) <= 0) break
      const [r] = await get().roll([6], 0)
      const dmg = r! * SC
      await get().updateCharacter(id, { hp: clamp((c.hp as number) - dmg, c.maxHp as number) }, `${k === 'rotting' ? 'Rot' : 'Fire'}: -${dmg}`)
      await get().log(`${c.name} takes ${dmg} from ${k === 'rotting' ? 'the rot' : 'burning'}`)
    }
  }
}
