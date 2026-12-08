// Started from the live page (index.html). The parity tests check the sets the
// backup page has stay unchanged; sets added since the cutover (Nameless King, Odi'ram, Xibalba, Izat'al) are the app's own.
/** One boss skill. dice "0", "-" or "none" is a utility skill (scene and sound, no damage). target s = one hero, a = area. */
export type SkillRow = { name: string; dice: string; range: number; target: 's' | 'a'; /** What it does, for the GM's Boss abilities list. */ text?: string }

/** Presets for the "Load a skill set..." menu on enemy sheets. */
export const SKILL_SETS: Record<string, SkillRow[]> = {
  "Aethelric: first encounter (3)": [
    {
      "name": "Warden's Cut",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero: a fast frostbitten slash. Can be parried (it is a sword, not a frost spell). On a miss: nothing."
    },
    {
      "name": "Rime Guard",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "No damage, no roll. Until the start of his next turn, the next melee hit against him deals half damage and frost creeps up that weapon: the attacker can’t parry until the end of their next turn. Ends after that one hit. Ranged attacks and spells ignore it."
    },
    {
      "name": "Chain Pull",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "Attack roll vs one hero up to 3 squares away. On a hit: damage, and the hero is dragged to a free square next to him (no save). Can be parried (the chain is a weapon): a beaten parry means no damage and no pull. If no square next to him is free, the hero is not pulled but still takes the damage."
    }
  ],
  "Aethelric: phase 1 (all)": [
    {
      "name": "Warden's Cut",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero: a fast frostbitten slash. Can be parried (it is a sword, not a frost spell). On a miss: nothing."
    },
    {
      "name": "Rime Guard",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "No damage, no roll. Until the start of his next turn, the next melee hit against him deals half damage and frost creeps up that weapon: the attacker can’t parry until the end of their next turn. Ends after that one hit. Ranged attacks and spells ignore it."
    },
    {
      "name": "Chain Pull",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "Attack roll vs one hero up to 3 squares away. On a hit: damage, and the hero is dragged to a free square next to him (no save). Can be parried (the chain is a weapon): a beaten parry means no damage and no pull. If no square next to him is free, the hero is not pulled but still takes the damage."
    },
    {
      "name": "Prison Bars",
      "dice": "3d8",
      "range": 3,
      "target": "a",
      "text": "No attack roll: ice bars burst from the floor in a 2x2 area up to 3 squares away. Each hero in it makes a DEX save against the attack total: beat it = half damage and not caged; fail = full damage and restrained until the end of their next turn (bars have AC 10, 50 HP; breaking them frees everyone inside). Dodge only."
    },
    {
      "name": "Frostbite Cleave",
      "dice": "3d8",
      "range": 2,
      "target": "a",
      "text": "No attack roll: a full circle hitting every hero within 2 squares of him. DEX save for half. Frost: dodge only, can’t be parried. Allies of his are not hit."
    },
    {
      "name": "Cold Snap",
      "dice": "0",
      "range": 3,
      "target": "s",
      "text": "No damage. One hero up to 3 squares away (he prefers the one who just dodged) makes a CON save: fail = slowed (half movement, can’t Dodge Roll) until the end of their next turn. Ends early if the hero takes fire damage."
    },
    {
      "name": "Warden's Toll",
      "dice": "0",
      "range": 8,
      "target": "a",
      "text": "No damage. Every hero within 8 squares makes a WIS save: fail = staggered until the end of their next turn (only 1 action instead of 2, no reactions). Can’t be dodged or parried (it is sound). Heroes behind full cover (an ice pillar between them and him) are unaffected."
    }
  ],
  "Aethelric: phase 2 (golden)": [
    {
      "name": "Golden Slash",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero: a fast slash trailing golden frost. Can be parried. On a hit the hero also can’t regain stamina at the start of their next turn."
    },
    {
      "name": "Shattering Wave",
      "dice": "4d6",
      "range": 4,
      "target": "a",
      "text": "No attack roll: a ring of golden ice hits every hero within 4 squares. DEX save for half. Dodge only. Heroes behind an ice pillar (full cover) are spared."
    },
    {
      "name": "Frozen Verdict",
      "dice": "6d8",
      "range": 6,
      "target": "s",
      "text": "Telegraphed (uses his action, announce it): a gold glyph marks the square of one hero up to 6 squares away. At the start of his next turn a beam strikes that exact square: whoever stands on it takes the damage, no save. Moving off the square avoids it completely; Dodge Roll halves it as usual. Can’t be parried. If he is stunned or changes phase before it lands, it fizzles."
    },
    {
      "name": "Jailer's Embrace",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero. On a hit: damage and sealed in golden ice: restrained, can’t act except a STR check (action) to break out, takes no other damage while sealed. Breaks after 2 rounds, on that STR check, or when allies deal 100 damage to the ice (AC 10). Can be parried (it is his grab): a beaten parry means no damage and no cage."
    },
    {
      "name": "Absolute Zero",
      "dice": "8d8",
      "range": 8,
      "target": "a",
      "text": "His ultimate, once per fight. Telegraphed: he announces it and the arena starts to freeze; it lands at the start of his next turn. Every hero not in full cover (behind an ice pillar, out of his line of sight) takes the damage, CON save for half. Heroes in cover take nothing. Can’t be parried; Dodge Roll only halves it (there is nowhere to roll to). Fizzles if he is stunned or killed first."
    },
    {
      "name": "Last Gasp",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "Once, when he first drops below 10% HP (out of turn, no action): every crack flares gold and every hero within 1 square is knocked prone (STR save resists). No damage. Then he fights on normally. If a single hit takes him from above 10% straight to 0, it never happens."
    }
  ],
  "Arachne: phase 1 (all)": [
    {
      "name": "Thread Needle",
      "dice": "2d6",
      "range": 3,
      "target": "s",
      "text": "Attack roll vs one hero up to 3 squares away. On a hit: damage, and the hero is pulled 2 squares toward her (STR save: not pulled, damage stays). Can be parried (a needle): a beaten parry means no damage and no pull."
    },
    {
      "name": "Silent Contract",
      "dice": "3d8",
      "range": 6,
      "target": "s",
      "text": "No attack roll. One hero up to 6 squares away chooses at once: hand her one potion or flask (it is gone, she drinks it and heals by its amount), or take the damage as psychic (WIS save for half). A hero with no potion must take the damage. Can’t be dodged or parried: it is a choice, not an attack."
    },
    {
      "name": "Web Snare",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage. A 2x2 sheet of gold thread falls up to 4 squares away. Each hero in it makes a DEX save: fail = restrained until the end of their next turn (a STR check as an action, or 30 fire damage to the web, frees them). Dodge Roll beaten = not caught. Can’t be parried."
    },
    {
      "name": "Quiet Venom",
      "dice": "1d6",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero: a painless prick. On a hit: damage, and CON save or slowed (half movement) until the end of their next turn. Can be parried (beaten parry = no damage, no venom)."
    },
    {
      "name": "Whisper Step",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. She vanishes and reappears on a free square behind any hero up to 6 squares away. Doesn’t provoke opportunity attacks. Her next attack this turn or next has advantage against that hero. Not possible if she is restrained."
    },
    {
      "name": "Seen It Coming",
      "dice": "0",
      "range": 20,
      "target": "s",
      "text": "Passive, her reaction: when a hero uses a Golden ability she can see, she collects a toll: she heals 100 HP and the hero loses 20 stamina. Once per round. Only Golden abilities, not normal or Crimson ones."
    },
    {
      "name": "The Bill Comes Due",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rule, no damage: the change to her spider form (phase 2) at 0 HP in phase 1. Every web, snare and slow from phase 1 stays. She acts at once with phase 2 moves on her next turn."
    }
  ],
  "Arachne: phase 2 (all)": [
    {
      "name": "Fang Bite",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero. On a hit: damage, and CON save or slowed (half movement, no Dodge Roll) until the end of their next turn. Can be parried."
    },
    {
      "name": "Leg Skewer",
      "dice": "3d10",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away: a spider leg spikes down. On a hit: damage. Can be parried (a parry beaten by 1-2 still takes half)."
    },
    {
      "name": "Web Cocoon",
      "dice": "0",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away. On a hit: wrapped: restrained, can’t act, can’t be targeted by her other attacks. Freed when an ally deals 50 slashing or fire damage to the cocoon (AC 10) or after 2 rounds. Can be dodged, not parried (it is silk, not a blow)."
    },
    {
      "name": "Venom Mist",
      "dice": "0",
      "range": 3,
      "target": "a",
      "text": "No attack roll: a 3-square cone in front of her. Each hero in it makes a CON save: fail = slowed and can’t drink flasks until the end of their next turn. No damage. Dodge only; holding your breath doesn’t help."
    },
    {
      "name": "Ceiling Drop",
      "dice": "4d8",
      "range": 2,
      "target": "a",
      "text": "Telegraphed: she climbs out of reach (can’t be targeted by melee, ranged at disadvantage) and her shadow marks a 2-square radius. At the start of her next turn she drops: everyone in the shadow takes the damage, DEX save for half, and is knocked prone on a fail. Leaving the shadow avoids it completely."
    },
    {
      "name": "Silk Net",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage. The floor within 4 squares of her becomes webbed for the rest of the fight: difficult terrain (each square costs 2). Fire burns a 2x2 patch of it away. She and her spiders move through it freely."
    },
    {
      "name": "Final Offer",
      "dice": "4d8",
      "range": 6,
      "target": "a",
      "text": "Once, below 25% HP. Every hero within 6 squares chooses: hand over one potion (she heals by its amount) or take the damage, DEX save for half. A hero without a potion must take it. Can’t be parried."
    }
  ],
  "Kernunos: phase 1 (all)": [
    {
      "name": "Antler Gore",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero: a lunging antler stab. Can be parried. On a hit: damage."
    },
    {
      "name": "Thorn Whip",
      "dice": "2d6",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away: a thorny vine lash. Can be parried. On a hit: damage."
    },
    {
      "name": "Spore Burst",
      "dice": "1d6",
      "range": 3,
      "target": "a",
      "text": "No attack roll: poison pollen bursts within 3 squares of him. Each hero makes a CON save: fail = full damage and poisoned (disadvantage on attacks) until the end of their next turn; save = half, not poisoned. Dodge only."
    },
    {
      "name": "Entangling Roots",
      "dice": "2d6",
      "range": 3,
      "target": "a",
      "text": "No attack roll: roots burst in a 2x2 area up to 3 squares away. DEX save: fail = full damage and restrained until the end of their next turn (STR check as an action to break free); save = half, not held. Dodge only."
    },
    {
      "name": "Stag Charge",
      "dice": "4d10",
      "range": 6,
      "target": "a",
      "text": "Telegraphed: he lowers his antlers and points a straight 6-square line (announce it). Next turn he charges along it: every hero in the line takes the damage and is knocked prone, DEX save for half and not prone. He stops at the end of the line or at a wall. Stepping out of the line avoids it. Can’t be parried."
    },
    {
      "name": "Heartwood Bloom",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "No damage: he heals 3d8 (x10). Fire damage of 50+ on him before his next turn destroys the bloom and cancels the heal (it heals at the start of his next turn)."
    },
    {
      "name": "Thorned Hide",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "Until the start of his next turn, any hero who hits him with a melee attack takes 1d6 piercing (no roll, no save). Ranged attacks and spells are safe."
    },
    {
      "name": "The Bloom Withers",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rule, no damage: the change to his rotten phase (phase 2) at 0 HP. Roots and spore clouds already on the field stay."
    }
  ],
  "Kernunos: phase 2 (all)": [
    {
      "name": "Rot Claw",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away. On a hit: damage, and a CON save against 10 + his attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. Can be parried."
    },
    {
      "name": "Maggot Swarm",
      "dice": "5d6",
      "range": 3,
      "target": "a",
      "text": "No attack roll: a 2x2 area up to 3 squares away. DEX save for half. The swarm stays 1 round: anyone who starts their turn in it takes 1d6 more. Dodge only."
    },
    {
      "name": "Bursting Pods",
      "dice": "4d8",
      "range": 4,
      "target": "a",
      "text": "No attack roll: pods burst one after another within 4 squares of him. CON save for half. Dodge only. Allies of his are spared."
    },
    {
      "name": "Rotting Embrace",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away. On a hit: damage and held in his ribcage: restrained, 1d8 at the start of each of their turns, until a STR check (action) or allies deal 100 damage to him. Can be dodged, not parried."
    },
    {
      "name": "Grave Roots",
      "dice": "3d8",
      "range": 6,
      "target": "a",
      "text": "No attack roll: dead roots erupt in a straight 6-square line from him. DEX save for half; fail also knocks prone. Dodge only. Stepping out of the line before his turn doesn’t help: it is not telegraphed."
    },
    {
      "name": "Vomit of Decay",
      "dice": "5d6",
      "range": 3,
      "target": "a",
      "text": "No attack roll: a 3-square cone of rotten sludge. CON save for half; fail also means no healing (flasks and abilities) until the end of their next turn. Dodge only."
    },
    {
      "name": "Plague Bloom",
      "dice": "8d6",
      "range": 10,
      "target": "a",
      "text": "His ultimate, once per fight. Telegraphed: pods swell across the arena (announce it); next turn they burst. Every hero within 10 squares takes the damage, CON save for half. Can’t be parried. Fire damage of 150+ on him before it lands burns the pods and cancels it."
    }
  ],
  "Kernunos: phase 3 (rooted)": [
    {
      "name": "Spring Returns",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Phase 3 rule. At about 10% HP he roots himself in place (can’t move, can’t be pushed) and drains the forest: he heals back to about 20-25% HP over his next turns using Withering Drain. Four great roots hold him to the ground, one on each side of his base (AC 13, 150 HP each; fire deals double): when all four are cut, the drain stops and he can move again."
    },
    {
      "name": "Withering Drain",
      "dice": "2d8",
      "range": 20,
      "target": "a",
      "text": "No attack roll: roots drain every hero on the field. CON save for half. He heals by the total damage dealt. Heroes standing on stone, or not touching the ground, are untouched."
    },
    {
      "name": "Rot Claw",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away. On a hit: damage, and a CON save against 10 + his attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. Can be parried."
    },
    {
      "name": "Maggot Swarm",
      "dice": "5d6",
      "range": 3,
      "target": "a",
      "text": "No attack roll: a 2x2 area up to 3 squares away. DEX save for half. The swarm stays 1 round: anyone who starts their turn in it takes 1d6 more. Dodge only."
    },
    {
      "name": "Bursting Pods",
      "dice": "4d8",
      "range": 4,
      "target": "a",
      "text": "No attack roll: pods burst one after another within 4 squares of him. CON save for half. Dodge only. Allies of his are spared."
    },
    {
      "name": "Rotting Embrace",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away. On a hit: damage and held in his ribcage: restrained, 1d8 at the start of each of their turns, until a STR check (action) or allies deal 100 damage to him. Can be dodged, not parried."
    },
    {
      "name": "Grave Roots",
      "dice": "3d8",
      "range": 6,
      "target": "a",
      "text": "No attack roll: dead roots erupt in a straight 6-square line from him. DEX save for half; fail also knocks prone. Dodge only. Stepping out of the line before his turn doesn’t help: it is not telegraphed."
    },
    {
      "name": "Vomit of Decay",
      "dice": "5d6",
      "range": 3,
      "target": "a",
      "text": "No attack roll: a 3-square cone of rotten sludge. CON save for half; fail also means no healing (flasks and abilities) until the end of their next turn. Dodge only."
    },
    {
      "name": "Plague Bloom",
      "dice": "8d6",
      "range": 10,
      "target": "a",
      "text": "His ultimate, once per fight. Telegraphed: pods swell across the arena (announce it); next turn they burst. Every hero within 10 squares takes the damage, CON save for half. Can’t be parried. Fire damage of 150+ on him before it lands burns the pods and cancels it."
    }
  ],
  "The Jailer (halfway)": [
    {
      "name": "Spine Lash",
      "dice": "1d6",
      "range": 3,
      "target": "s",
      "text": "His light attack: the spine whip cracks at one hero up to 3 squares away. Can be parried."
    },
    {
      "name": "Iron Knuckle",
      "dice": "2d6",
      "range": 1,
      "target": "s",
      "text": "His heavy attack: a shackled fist hammers one adjacent hero. STR save or knocked prone. Can be parried, but a parry still takes half."
    },
    {
      "name": "Shackle Snare",
      "dice": "1d6",
      "range": 4,
      "target": "s",
      "text": "The whip coils around a hero up to 4 squares away: DEX save or pulled to a square next to him and restrained until the end of their next turn (STR check to break free as an action). Sets up Into the Cage."
    },
    {
      "name": "Into the Cage",
      "dice": "1d6",
      "range": 1,
      "target": "s",
      "text": "He stuffs a restrained or prone hero next to him into his belly cage (STR save to resist). Caged: 1d6 at the start of each of their turns, can't act except a STR check to escape; allies free them by dealing 150 damage to him in one round. One prisoner at a time. If he doesn't have a target, roll again."
    },
    {
      "name": "Choir of the Caged",
      "dice": "1d6",
      "range": 3,
      "target": "a",
      "text": "The skulls in his cage scream: every hero within 3 squares takes the damage and makes a WIS save or is frightened of him until the end of their next turn (disadvantage on attacks against him, can't move closer). Can't be parried."
    },
    {
      "name": "Execution Sweep",
      "dice": "2d8",
      "range": 3,
      "target": "a",
      "text": "Telegraphed: he spends his turn winding the whip back (announce it), then next turn sweeps a full circle 3 squares around him. DEX save for half, or Dodge. Can't be parried. He never uses it twice in a row."
    },
    {
      "name": "Warden's Keys",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Halfway boss of Calden's Keep, for a level 2 party: HP 1,500, AC 15, size 2x2. Roll a d6 for his move (1-6 in this order; a 6 right after a 6 is a Spine Lash). He carries the Keep's keys: killing him opens the cells, and the captive heroes inside (Odrig, Yorik, Otto, Yerana) can be freed."
    }
  ],
  "Remade Triumvirate (halfway)": [
    {
      "name": "Sickle Hook",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "His light attack: the ghoul fused to his chest hooks one adjacent hero with its sickle. Can be parried."
    },
    {
      "name": "Leg Impale",
      "dice": "1d8",
      "range": 2,
      "target": "s",
      "text": "A spiked spider leg stabs one hero up to 2 squares away like a spear. Can be parried."
    },
    {
      "name": "Greatblade Cleave",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "His heavy attack: the greatsword sweeps an arc in front of him, hitting up to 2 heroes within 2 squares. Can be parried (a parry still takes half)."
    },
    {
      "name": "Skitter Charge",
      "dice": "1d8",
      "range": 6,
      "target": "a",
      "text": "He charges up to 6 squares in a straight line through the party: every hero in the path takes the damage and makes a STR save or is knocked prone. Dodge to avoid it."
    },
    {
      "name": "Stone Maul Crash",
      "dice": "3d6",
      "range": 3,
      "target": "a",
      "text": "Telegraphed: he raises the stone maul for a turn (announce it and mark the target square), then crashes it down: everyone within 1 square of the mark takes the damage, DEX save for half. Can't be parried. The squares become rubble (difficult terrain). Never twice in a row."
    },
    {
      "name": "Three in One",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Halfway boss of Arachne's region, fought with the Dark Elf High Priestess, for a level 3-4 party: HP 1,500, AC 16, size 2x2. Roll a d6 (1-5 in this order; 6 = Sickle Hook). He gets one action per turn, two after her Webcrown Blessing. If the Priestess dies first, Widowed Fury: +1d6 on all his hits and +2 squares of movement for the rest of the fight."
    }
  ],
  "Dark Elf High Priestess (halfway)": [
    {
      "name": "Venom Dagger",
      "dice": "1d6",
      "range": 1,
      "target": "s",
      "text": "Her light attack: a poisoned slash at one adjacent hero. CON save or poisoned until the end of their next turn (disadvantage on attacks). Can be parried."
    },
    {
      "name": "Blinding Silk",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "Her staff sprays silk at one hero up to 6 squares away: DEX save or restrained until the end of their next turn (STR check as an action to tear free). Can't be parried."
    },
    {
      "name": "Webcrown Blessing",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "She empowers the Triumvirate: on his next turn he takes two actions instead of one (roll twice)."
    },
    {
      "name": "Mend the Remade",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "Silk stitches his wounds: the Triumvirate regains 3d8 x10 HP (about 135). Only if he's below max HP; otherwise she uses Webcrown Blessing."
    },
    {
      "name": "Silk Step",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "She melts into the webs and reappears up to 6 squares away, out of reach. She uses it whenever a hero ends their turn next to her; otherwise treat this roll as Venom Dagger."
    },
    {
      "name": "Bound by Silk",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Fights beside the Remade Triumvirate: HP 500, AC 13, size 1x1, her own turn in initiative. She stays behind him. Roll a d6: 1 Venom Dagger, 2 Blinding Silk, 3-4 Webcrown Blessing, 5 Mend the Remade, 6 Silk Step. If the Triumvirate dies first, she flees into the tunnels: catch her within 3 rounds or she escapes to warn Arachne."
    }
  ],
  "The Corrupted Idol (halfway)": [
    {
      "name": "Bone Scythe",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Her light attack: the beast's bone blade slashes one hero up to 2 squares away. Can be parried."
    },
    {
      "name": "Marrow Trample",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Her heavy attack: the skeletal beast stamps on one adjacent hero. STR save or knocked prone. Can't be parried (it's a whole leg), dodge only."
    },
    {
      "name": "Mudra of Rot",
      "dice": "2d6",
      "range": 3,
      "target": "a",
      "text": "The statue's hands form sacred gestures and vivid green rot spills out: every hero within 3 squares takes the damage, CON save or Rotting until the end of their next turn (healing and flasks do nothing). Can't be parried."
    },
    {
      "name": "Flesh Tendrils",
      "dice": "1d10",
      "range": 3,
      "target": "a",
      "text": "Red tendrils lash out at up to 2 heroes within 3 squares: STR save or pulled next to her and restrained until the end of their next turn. Can be dodged, not parried."
    },
    {
      "name": "Threefold Gaze",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "Her three faces turn on the party: every hero who can see her within 6 squares makes a WIS save or kneels in worship, losing their movement and reaction until the end of their next turn. Looking away (disadvantage on attacks against her) avoids it."
    },
    {
      "name": "Idol's Communion",
      "dice": "3d8",
      "range": 4,
      "target": "a",
      "text": "Telegraphed: the statue raises all four arms for a turn (announce it), then rot-light bursts 4 squares around her: CON save for half. She regains 100 HP for each hero who failed. Can't be parried. Never twice in a row."
    },
    {
      "name": "False Goddess",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Halfway boss of Kernunos's forest, for a level 5 party: HP 2,200, AC 16, size 3x3. Roll a d6 (1-6 in this order; a 6 right after a 6 is Bone Scythe). She is one creature: a headless beast with the idol statue grown where its head should be. Three faces: she can't be flanked or surprised, and Sneak Attack never gets its extra dice on her. At half HP, 2 Awakened Blood crawl out of her flesh (elites, HP 300 each). Her shrine is the first sign of the forest's rot."
    }
  ],
  "Alithrax (halfway)": [
    {
      "name": "Rending Claw",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "His light attack: a bony claw rakes one adjacent hero. Can be parried."
    },
    {
      "name": "Tendril Maw",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "His heavy attack: the lion-like jaws bite one hero up to 2 squares away and the tendril beard holds on: STR save or grappled, taking 1d10 at the start of each of their turns until they break free (STR check as an action) or he takes 200 damage. Can be parried (a parry still takes half)."
    },
    {
      "name": "Tattered Gale",
      "dice": "1d10",
      "range": 4,
      "target": "a",
      "text": "His wings beat a gust in a 4-square cone: everyone in it takes the damage and makes a STR save or is pushed 3 squares away. Pushed off a ledge on the peak = fall damage. Can't be parried or dodged, only resisted."
    },
    {
      "name": "Rot Breath",
      "dice": "4d6",
      "range": 5,
      "target": "a",
      "text": "Telegraphed: he rears back with a wet rattling breath for a turn (announce it), then spews black bile in a 5-square cone: CON save for half. Anyone who failed is Corroded: -1 AC for the rest of the fight (stacks up to -2). Can't be parried. Never twice in a row."
    },
    {
      "name": "Storm Dive",
      "dice": "2d10",
      "range": 8,
      "target": "a",
      "text": "He takes off into the storm (melee can't reach him; his shadow marks a square up to 8 squares away), then dives onto it at the start of his next turn: everyone within 1 square of the mark takes the damage, DEX save for half, and is knocked prone on a fail. Only while he can still fly."
    },
    {
      "name": "Writhing Mane",
      "dice": "1d8",
      "range": 1,
      "target": "a",
      "text": "The tendrils along his spine lash every hero next to him. Also a reaction once per round when a hero hits him in melee: that hero takes the damage (no roll on his turn)."
    },
    {
      "name": "Rotting Wings",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Halfway boss of the Sky region, for a level 6-7 party: HP 2,600, AC 17, size 3x3. Once a dragon, now something the rot in these mountains (Aldrich's) has eaten; black tendrils trail wherever he lands. Roll a d6 (1-6 in this order; a 4 right after a 4 is Rending Claw). At half HP his wings tear through: he can't fly any more, so Storm Dive becomes Tattered Gale, and he gets +1d6 on Rending Claw and Tendril Maw."
    }
  ],
  "The Great Yokai (halfway)": [
    {
      "name": "Fan of Bones",
      "dice": "2d6",
      "range": 1,
      "target": "s",
      "text": "His light attack: a bone fan snaps open and slashes one adjacent hero. With six arms he strikes again at another adjacent hero if there is one (roll damage twice). Can be parried."
    },
    {
      "name": "Lantern Sweep",
      "dice": "3d8",
      "range": 2,
      "target": "a",
      "text": "His heavy attack: the lantern pole sweeps everyone within 2 squares in front of him. STR save or knocked prone. A parry still takes half."
    },
    {
      "name": "Soul Harvest",
      "dice": "0",
      "range": 4,
      "target": "s",
      "text": "He pulls the soul of one hero within 4 squares into a lantern: WIS save or lose 20% of their max HP until that lantern is broken. He has 4 lanterns on his pole (AC 12, 100 HP each; hitting one is a normal attack). Breaking a lantern returns that soul. Each full lantern heals him 50 HP at the start of his turn."
    },
    {
      "name": "Funeral Bell",
      "dice": "2d6",
      "range": 6,
      "target": "a",
      "text": "He rings the bell: every hero within 6 squares takes the damage (psychic) and makes a WIS save or loses their reaction and can't drink a flask until the end of their next turn. Can't be parried or dodged."
    },
    {
      "name": "Wandering Wisps",
      "dice": "2d6",
      "range": 8,
      "target": "a",
      "text": "He lets three trapped souls loose: up to 3 different heroes within 8 squares are each hit (DEX save for half). If a lantern holds a hero's soul, that hero is hit first and takes the full damage."
    },
    {
      "name": "Final Toll",
      "dice": "5d6",
      "range": 6,
      "target": "a",
      "text": "Telegraphed: he sheathes the red katana and goes still for a turn (announce it). Next turn he dashes up to 6 squares in a straight line, cutting everyone in the path: DEX save for half. Can't be parried. Never twice in a row."
    },
    {
      "name": "Collector of Souls",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Izat'al's right hand, halfway boss of her kingdom, for a level 9-10 party: HP 3,400, AC 18, size 2x2. He collects the souls the Golden Wave drains for her. Roll a d6 (1-6 in this order; a 6 right after a 6 is Fan of Bones). When he dies, every lantern breaks: stolen souls return and each hero heals 10% of their max HP."
    }
  ],
  "Azael: phase 1 (halfway)": [
    {
      "name": "Reaper's Arc",
      "dice": "1d8",
      "range": 2,
      "target": "s",
      "text": "His light attack: a fast crescent of the bone scythe at one hero up to 2 squares away. Can be parried."
    },
    {
      "name": "Skull Hook",
      "dice": "1d8",
      "range": 3,
      "target": "s",
      "text": "The scythe's hook catches a hero up to 3 squares away: STR save or pulled next to him (his next attack on them this turn has advantage). Can be parried."
    },
    {
      "name": "Wing Dash",
      "dice": "1d8",
      "range": 8,
      "target": "s",
      "text": "One wing beat and he's across the field: moves up to 8 squares without provoking, then strikes the hero he lands next to. Can be parried. He loves to dash onto the backline."
    },
    {
      "name": "Hellchain Bind",
      "dice": "1d6",
      "range": 2,
      "target": "a",
      "text": "The chains on his armour lash everyone within 2 squares: DEX save or restrained until the end of their next turn (STR check as an action to break free)."
    },
    {
      "name": "Harvest Cleave",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "His heavy attack: a full horizontal cleave hitting every hero within 2 squares in front of him. Can be parried (a parry still takes half). Uses both his actions this turn."
    },
    {
      "name": "Black Candles",
      "dice": "1d6",
      "range": 4,
      "target": "a",
      "text": "The black candles of his altar flare: a 2x2 area up to 4 squares away bursts into hellfire for 2 rounds. Anyone starting their turn in it takes the damage (DEX save for half)."
    },
    {
      "name": "Demon's Pace",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Halfway boss of Odi'ram's lands, for a level 7-8 party: phase 1 HP 1,600, AC 18, size 2x2 (a tall knight, and devastating). Two actions per turn like the players: roll a d6 twice (1-6 in this order; Harvest Cleave takes both). He never stays still: after every action he may move up to 3 squares. At 0 HP he tears off his chains: phase 2 (Unchained Azael)."
    }
  ],
  "Azael: phase 2 (unchained)": [
    {
      "name": "Reaper's Arc",
      "dice": "1d8",
      "range": 2,
      "target": "s",
      "text": "His light attack, now trailing embers: one hero up to 2 squares away. Can be parried."
    },
    {
      "name": "Skull Hook",
      "dice": "1d8",
      "range": 3,
      "target": "s",
      "text": "The hook pulls a hero up to 3 squares away next to him: STR save. Can be parried."
    },
    {
      "name": "Wing Dash",
      "dice": "1d8",
      "range": 10,
      "target": "s",
      "text": "Now up to 10 squares without provoking, leaving a line of fire on the squares he crossed (1d6 to anyone who enters it this round)."
    },
    {
      "name": "Infernal Reap",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "His heavy attack: the scythe wreathed in hellfire. The hero hit burns for 1d6 at the start of their next 2 turns. A parry still takes half and still burns."
    },
    {
      "name": "Ruin Wings",
      "dice": "2d6",
      "range": 2,
      "target": "a",
      "text": "His wings snap open: every hero within 2 squares takes fire damage and is pushed 2 squares away (STR save: no push, half damage)."
    },
    {
      "name": "Hellfire Dive",
      "dice": "4d6",
      "range": 8,
      "target": "a",
      "text": "Telegraphed: he takes off (out of melee reach) and a burning circle marks a square up to 8 squares away; next turn he dives onto it: everyone within 2 squares of it takes the damage, DEX save for half. Can't be parried. Uses both his actions. Never twice in a row."
    },
    {
      "name": "Unchained Azael",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Phase 2: HP 1,200, AC 17. Still two actions per turn (roll a d6 twice: 1-6 in this order; Hellfire Dive takes both). His body cracks with hellfire: any hero who hits him in melee takes 1d6 fire (once per hero per round). Still moves up to 3 squares after every action."
    }
  ],
  "Yesod, the Infinite Witness (void 1)": [
    {
      "name": "Witness Gaze",
      "dice": "2d6",
      "range": 10,
      "target": "s",
      "text": "His light attack: one of his floating eyes fires a thin beam at a hero up to 10 squares away. Fired from an eye, so every living eye is a possible source; can't be parried."
    },
    {
      "name": "Tendril Grasp",
      "dice": "2d10",
      "range": 3,
      "target": "s",
      "text": "His heavy attack: tendrils burst from the floor under a hero within 3 squares: STR save or restrained until the end of their next turn. Dodge to avoid it."
    },
    {
      "name": "Thousand Eyes Open",
      "dice": "1d8",
      "range": 10,
      "target": "a",
      "text": "Every living eye fires at once: roll 1d8 for each living eye and spread the hits across the party as he likes (DEX save for half each). The more eyes the party has broken, the weaker this gets."
    },
    {
      "name": "Unblinking Mark",
      "dice": "0",
      "range": 10,
      "target": "s",
      "text": "He brands one hero with an eye sigil: until an eye is broken, all his attacks against that hero have advantage, and the mark can't be hidden or dodged out of."
    },
    {
      "name": "Monolith Stare",
      "dice": "2d8",
      "range": 5,
      "target": "a",
      "text": "The eye-covered slabs behind him glare in a 5-square cone: WIS save or frightened until the end of their next turn (can't move closer, disadvantage on attacks), half damage on a save."
    },
    {
      "name": "All-Seeing Judgement",
      "dice": "5d6",
      "range": 20,
      "target": "a",
      "text": "Telegraphed: he raises every arm and the eyes start to glow (announce it). Next turn, blinding light hits every hero that any living eye can see: WIS save for half. Breaking line of sight (behind pillars, or the eyes that see you broken) avoids it completely. Never twice in a row."
    },
    {
      "name": "Infinite Witness",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. First of the void's three experiments, for a level 9 party: HP 2,400, AC 16, size 3x3, never moves. Izat'al's first attempt: a thing that sees and remembers everything. Nothing can hide from him (no stealth, invisibility or hiding in his room). 6 eyes float around the arena (AC 14, 120 HP each): while any eye lives, his body takes half damage. The eyes can be Lidless Cherub minis (still AC 14, 120 HP). His drafts answer him: when the first eye breaks, and again when the third breaks, a Lidless Cherub (Ginnungagap set, its own sheet; use Copy for the second) floats in at the arena's edge; this costs him no action. One action per turn: roll a d6 (1-6 in this order; a 6 right after a 6 is Witness Gaze)."
    }
  ],
  "Tiferet, the Perfect Balance (void 2)": [
    {
      "name": "Reaching Hands",
      "dice": "2d6",
      "range": 12,
      "target": "s",
      "text": "Its light attack: one long arm reaches across the room to strike any hero within 12 squares. Can be parried."
    },
    {
      "name": "Weighing Grasp",
      "dice": "2d10",
      "range": 12,
      "target": "s",
      "text": "Its heavy attack: several arms seize a hero anywhere in the room and lift them: STR save or restrained in the air until the end of their next turn (they can still attack the arms holding them). A parry still takes half."
    },
    {
      "name": "Equalize",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "It balances the party: the hero with the highest HP percentage and the one with the lowest both go to the average of the two percentages. Generous to the weak, cruel to the strong. Can't be resisted."
    },
    {
      "name": "Rebalance",
      "dice": "2d8",
      "range": 20,
      "target": "a",
      "text": "Its two halves even out: the half with less HP heals up to match the other, and a shockwave hits every hero (CON save for half). If its halves are already within 200 HP of each other, it does nothing but the shockwave."
    },
    {
      "name": "Eyestalk Volley",
      "dice": "1d10",
      "range": 8,
      "target": "a",
      "text": "Dozens of eyestalks fire in every direction: every hero within 8 squares takes the damage, DEX save for half."
    },
    {
      "name": "Perfect Judgement",
      "dice": "5d6",
      "range": 20,
      "target": "a",
      "text": "Telegraphed: its two banners rise (announce it). Next turn they crash down on the left and right halves of the room: everyone outside the narrow center line (the 1-square-wide line through its body) takes the damage, DEX save for half. Standing in the center line is completely safe. Never twice in a row."
    },
    {
      "name": "Perfect Balance",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Second of the void's experiments, for a level 9 party: HP 3,200 as two halves of 1,600 (make two enemy sheets, Left and Right, on the same 3x3 mini). Damage goes to the half on the attacker's side of its center line (attackers on the line choose). It dies when both halves reach 0. Rooted, but its arms reach the whole room. AC 17. Counterweight: once per round, when a single hit deals 150+ damage, it strikes that hero back for 2d6. If one half is 400+ HP lower at the start of its turn, it uses Rebalance instead of rolling. Otherwise roll a d6 (1-6 in this order)."
    }
  ],
  "Zarael: phase 1 (masked, void 3)": [
    {
      "name": "Crescent Axe",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Her light attack: a heavy arc of the huge axe at one hero up to 2 squares away. Can be parried (a parry still takes half; it's a huge axe)."
    },
    {
      "name": "Regal Sweep",
      "dice": "3d8",
      "range": 2,
      "target": "a",
      "text": "Her heavy attack: the axe spins in a full circle, hitting every hero within 2 squares: STR save or knocked prone. A parry still takes half."
    },
    {
      "name": "Wingbeat",
      "dice": "1d10",
      "range": 8,
      "target": "a",
      "text": "Her wings beat once: everyone within 2 squares takes the damage and is pushed 2 squares, then she lands anywhere up to 8 squares away without provoking."
    },
    {
      "name": "Tendril Thorns",
      "dice": "2d6",
      "range": 3,
      "target": "a",
      "text": "Clawed tendrils lash up to 2 heroes within 3 squares. Can be dodged, not parried."
    },
    {
      "name": "Queen's Decree",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "She commands: every hero within 6 squares makes a WIS save or must use their next movement to move away from her. A queen is not approached without leave."
    },
    {
      "name": "Executioner's Fall",
      "dice": "5d6",
      "range": 4,
      "target": "a",
      "text": "Telegraphed: she raises the axe and marks a 4-square line in front of her (announce it). Next turn it falls on everyone in the line: DEX save for half. Can't be parried. Never twice in a row."
    },
    {
      "name": "The Masked Queen",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Last of the void's experiments, closest to Xibalba, for a level 9 party. Phase 1 (masked): HP 2,200, AC 18, size 3x3, flies. Izat'al's attempt at a queen to rule the void; she lost her face, and herself. One action per turn: roll a d6 (1-6 in this order). At 0 HP the mask breaks: phase 2 (The Faceless Queen)."
    }
  ],
  "Zarael: phase 2 (faceless)": [
    {
      "name": "Crescent Axe",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Her light attack, now wild and fast: one hero up to 2 squares away. A parry still takes half."
    },
    {
      "name": "Regal Sweep",
      "dice": "3d8",
      "range": 2,
      "target": "a",
      "text": "Her heavy attack: a full-circle sweep on every hero within 2 squares, STR save or prone. A parry still takes half."
    },
    {
      "name": "Tendril Thorns",
      "dice": "2d6",
      "range": 4,
      "target": "a",
      "text": "The tendrils go frenzied: up to 3 heroes within 4 squares. Can be dodged, not parried."
    },
    {
      "name": "Hollow Scream",
      "dice": "2d8",
      "range": 4,
      "target": "a",
      "text": "The hole where her face was screams: every hero within 4 squares takes psychic damage and makes a WIS save or is frightened until the end of their next turn. Can't be parried or dodged."
    },
    {
      "name": "Void Hunger",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "The void opens behind her: every hero within 6 squares is pulled 2 squares toward her (STR save to resist). The first taste of what waits beyond her."
    },
    {
      "name": "Faceless Maw",
      "dice": "5d6",
      "range": 1,
      "target": "s",
      "text": "Telegraphed: her tendrils seize one adjacent hero (STR save; on a fail they're restrained, announce it). On her next turn, if they haven't broken free (STR check as an action, or allies deal 200 damage to her), the maw devours them for the damage and she heals half of it. Uses both her actions. Never twice in a row."
    },
    {
      "name": "The Faceless Queen",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Phase 2 (faceless): HP 1,800, AC 17. Two actions per turn: roll a d6 twice (1-6 in this order; Faceless Maw takes both). She can still fly. The party should leave this fight knowing something worse is ahead."
    }
  ],
  "Desidia: phase 1 (slumber, secret)": [
    {
      "name": "Sleeper's Grasp",
      "dice": "1d8",
      "range": 4,
      "target": "s",
      "text": "Her light attack: pale hands reach out of the purple smoke for one hero up to 4 squares away. Attack roll; on a hit, damage and +1 Slumber. Can be parried (beaten parry: no damage, no Slumber)."
    },
    {
      "name": "Shackle Chains",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "Her heavy attack: the throne's chains lash out at one hero up to 3 squares away. Attack roll; on a hit, damage and DEX save or pulled 2 squares toward her and restrained until the end of their next turn (STR check as an action to break free). Can be parried, but a parry still takes half."
    },
    {
      "name": "Lullaby",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage, no attack roll. She hums: every hero within 6 squares makes a WIS save against 10 + her attack bonus, or gains +1 Slumber. A hero who moved 2 or more squares on their last turn, or holds a lit torch, has advantage. Can't be dodged or parried (it's sound); covering your ears doesn't help."
    },
    {
      "name": "Velvet Smoke",
      "dice": "2d6",
      "range": 5,
      "target": "a",
      "text": "No attack roll: a 2x2 cloud of purple smoke up to 5 squares away. CON save for half. The cloud stays 2 rounds: a hero who starts their turn in it gains +1 Slumber (no save). Fire damage on the cloud or a lit torch waved through it (an action) clears it. Dodge only."
    },
    {
      "name": "Sweet Dreams",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. She blows a kiss at the hero with the most Slumber within 6 squares (at least 1). WIS save against 10 + her attack bonus: fail = they fall asleep now, whatever their Slumber count. Can't be dodged or parried. If no hero has Slumber, roll again."
    },
    {
      "name": "Feast of Dreams",
      "dice": "2d8",
      "range": 20,
      "target": "a",
      "text": "No attack roll, no save: every hero who is asleep takes the damage as psychic and she heals by the total. They stay asleep. If no hero is asleep, she uses Sleeper's Grasp instead."
    },
    {
      "name": "Throne of Sleepers",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Secret boss of the frozen region, for a level 3 party: HP 1,800, AC 15, size 3x3, never leaves her throne (can't be pushed, pulled or knocked prone). Roll a d6 (1-6 in this order). SLUMBER: each stack lowers that hero's stamina regen by 5. At 3 stacks they fall asleep: prone, lose their turns, can't dodge or parry, and attacks against them have advantage. A sleeper wakes (Slumber back to 0) when they take damage, or when an adjacent ally spends an action to shake them. A flask or a lit torch held at the start of their turn removes 1 stack. Holding a torch takes a hand (no shield, no two-handed weapon). FOUR SHACKLED SLEEPERS are chained to her throne (AC 12, 50 HP each): breaking one's chain wakes it screaming, and every hero within 3 squares loses all Slumber. At 0 HP she wakes: phase 2."
    }
  ],
  "Desidia: phase 2 (nightmare)": [
    {
      "name": "Rude Awakening",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Her light attack: claws rake one hero up to 2 squares away. Attack roll. Against a sleeping hero it always hits and is a critical hit (dice doubled), and wakes them. Can be parried by an awake hero."
    },
    {
      "name": "Chain Flail",
      "dice": "2d10",
      "range": 2,
      "target": "a",
      "text": "Her heavy attack, no attack roll: she whirls her broken shackles around her, hitting every hero within 2 squares. DEX save for half; fail also knocks prone. Dodge only. Sleeping heroes get no save."
    },
    {
      "name": "Night Terror",
      "dice": "2d6",
      "range": 6,
      "target": "s",
      "text": "No attack roll: one hero up to 6 squares away sees their worst dream. WIS save against 10 + her attack bonus: fail = psychic damage, frightened of her until the end of their next turn (disadvantage on attacks against her, can't move closer) and +1 Slumber; save = half damage, nothing else. A lit torch gives advantage. Can't be dodged or parried."
    },
    {
      "name": "Dream Eater's Kiss",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero. On a hit, damage and she heals half of it; against a sleeping hero she heals all of it (they still wake from the damage). Can be parried by an awake hero."
    },
    {
      "name": "Endless Night",
      "dice": "2d6",
      "range": 20,
      "target": "a",
      "text": "Telegraphed: she raises her arms and the light dims (announce it). At the start of her next turn every hero who isn't holding a lit torch or standing next to one takes the damage as cold and gains +2 Slumber, CON save for half damage (the Slumber stays). Heroes in the light are untouched. Fizzles if she is stunned or killed first. Never twice in a row."
    },
    {
      "name": "Summon Nightmare",
      "dice": "0",
      "range": 3,
      "target": "a",
      "text": "No damage, no roll: she calls one of the three horrors of her dream, in this order, the first time her HP drops below each mark: 75% the Dream Eater, 50% the Bogeyman, 25% the Nightmare Aberration. Each crawls out of the smoke on a free square within 3 squares of her and acts right after her. They are mini-bosses: stronger than elites, weaker than a boss (their own sheets come with the minions). A big hit that skips a mark calls every horror it passed. If this move is rolled while no mark is due, she uses Night Terror instead. Horrors attack sleeping heroes first."
    },
    {
      "name": "The Nightmare Wakes",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Phase 2: HP 1,200, AC 16, size 2x2. Nobody is supposed to stay awake in her dream: when the heroes break her, she panics for the first time in ages, rises from the throne and moves 6 squares a turn. Roll a d6 (1-6 in this order). Slumber rules from phase 1 carry over, and a sleeping hero now also takes 1d8 psychic at the start of each of their skipped turns (that damage doesn't wake them). Her three horrors arrive at 75%, 50% and 25% HP (Summon Nightmare): killing each one before the next arrives keeps the fight under control. When she dies, every horror fades and every hero wakes."
    }
  ],
  "Iniha Yunvra: phase 1 (drow queen, secret)": [
    {
      "name": "Venom Lash",
      "dice": "1d8",
      "range": 3,
      "target": "s",
      "text": "Her light attack: a whip of poisoned silk cracks at one hero up to 3 squares away. Attack roll; on a hit, damage and CON save or poisoned (disadvantage on attacks) until the end of their next turn. Can be parried (beaten parry: no damage, no poison)."
    },
    {
      "name": "Spider Spines",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Her heavy attack: the spider legs on her back stab one adjacent hero. Attack roll. Can be parried, but a parry still takes half."
    },
    {
      "name": "Silk Puppet",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. Invisible threads seize one hero up to 6 squares away: DEX save against 10 + her attack bonus or strung. At the start of their next turn she moves them up to 3 squares (no free attacks against them) and they make one light attack against an ally of her choice in reach (if none, they just move). Then the strings fall. A STR check as an action, or an ally cutting the threads (an action, adjacent), frees them before that. Can't be parried."
    },
    {
      "name": "Drow Darkness",
      "dice": "0",
      "range": 8,
      "target": "a",
      "text": "No damage. A 3x3 cloud of magical darkness up to 8 squares away, for 2 rounds. Heroes inside are blinded (disadvantage on attacks, attacks against them have advantage) and can't see out; torches and fire don't light it. She and her spiders see through it normally and have advantage attacking anyone inside. Only one cloud at a time: a new one replaces the old."
    },
    {
      "name": "Brood Call",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage. 3 spiderlings scuttle out within 4 squares of her (AC 12, 60 HP each, speed 6, climb walls, bite 1d4 + CON save or poisoned). They act right after her. Never more than 6 at once: with 6 up, she uses Queen's Venom Bolt instead."
    },
    {
      "name": "Queen's Venom Bolt",
      "dice": "2d6",
      "range": 10,
      "target": "s",
      "text": "Attack roll vs one hero up to 10 squares away: a bolt of green-black venom. On a hit, damage and the hero can't regain HP (flasks or abilities) until the end of their next turn. Dodge only (a spell, it can't be parried)."
    },
    {
      "name": "Court of the Drow",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Secret boss of Arachne's caves, for a level 4 party: HP 2,000, AC 16, size 1x1, speed 6. She climbs walls and ceilings at full speed and can fight from them (melee heroes can't reach her up there unless they climb or she comes down). Roll a d6 (1-6 in this order). Her guardian, the Bulette, waits in the tunnel before her throne cavern. At 0 HP she tears herself open and becomes the Brood Mother: phase 2."
    }
  ],
  "Iniha Yunvra: phase 2 (brood mother)": [
    {
      "name": "Brood Fangs",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Her light attack: the giant spider bites one adjacent hero. Attack roll; on a hit, damage and CON save or poisoned until the end of their next turn. Can be parried."
    },
    {
      "name": "Brood Impale",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Her heavy attack: a leg spikes down on one hero up to 2 squares away. Attack roll. Can be parried, but a parry still takes half."
    },
    {
      "name": "Web Spray",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage, no attack roll: a 4-square cone of web. Each hero in it makes a DEX save against 10 + her attack bonus or is restrained until they break free (STR check as an action, or 30 fire or slashing damage to the web from an ally). Dodge Roll beaten = not caught. Can't be parried."
    },
    {
      "name": "Pounce",
      "dice": "2d8",
      "range": 6,
      "target": "s",
      "text": "No attack roll: she leaps up to 6 squares onto one hero (doesn't provoke free attacks). DEX save: fail = full damage and knocked prone; save = half, not prone. Dodge only. Size 3+ enemies she can't pounce on."
    },
    {
      "name": "Feeding Frenzy",
      "dice": "3d8",
      "range": 1,
      "target": "s",
      "text": "Only against an adjacent hero who is restrained or prone: attack roll with advantage. On a hit, damage and she heals half of it. A restrained hero can't Dodge Roll; a prone one can only parry. If no adjacent hero is restrained or prone, she uses Brood Fangs instead."
    },
    {
      "name": "Hatch",
      "dice": "0",
      "range": 3,
      "target": "a",
      "text": "No damage. 4 spiderlings burst from the egg clutch (same stats as in phase 1), on free squares next to the clutch. Never more than 6 at once. If the clutch is destroyed, she uses Web Spray instead."
    },
    {
      "name": "The Egg Clutch",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Phase 2: HP 1,800, AC 15, size 3x3, speed 8, climbs walls. Roll a d6 (1-6 in this order). Her egg clutch sits beside her (AC 10, 300 HP, doesn't move): while it stands, Hatch makes spiderlings. Destroying it ends Hatch, but she is enraged for the rest of the fight: +1 to attack and her speed becomes 10. Spiderlings still alive stay. When she dies, every spiderling flees into the dark."
    }
  ],
  "Cadmus the Exhumed: phase 1 (secret)": [
    {
      "name": "Royal Blade",
      "dice": "1d8",
      "range": 2,
      "target": "s",
      "text": "His light attack: the king's sword slashes one hero up to 2 squares away. Attack roll. Can be parried."
    },
    {
      "name": "Headsman's Axe",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "His heavy attack: the axe falls on one hero up to 2 squares away. Attack roll. Can be parried, but a parry still takes half."
    },
    {
      "name": "Kneel Before Me",
      "dice": "2d6",
      "range": 6,
      "target": "a",
      "text": "No attack roll: he roars his command at every hero within 6 squares. Each hero chooses first: kneel willingly (they drop prone, take no damage, and their turn's movement is spent standing up), or defy him and make a WIS save against 10 + his attack bonus: fail = psychic damage and knocked prone; save = half damage, still standing. Can't be dodged or parried (it's his voice)."
    },
    {
      "name": "Call the Guard",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. 2 Gravebound soldiers claw up from the floor on free squares within 6 squares of him (AC 13, 150 HP each, speed 5, spear 1d8 with reach 2). They act right after him. Never more than 4 at once: with 4 up, he uses Royal Blade instead."
    },
    {
      "name": "Royal Levy",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. He demands his tax: every hero within 6 squares makes a CON save against 10 + his attack bonus or loses 20 stamina. He heals 30 for each hero who failed. A hero with less than 20 stamina loses what they have (and still counts). Can't be dodged or parried."
    },
    {
      "name": "Wall of Shields",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "No damage. The shields of his dead close around the throne until the start of his next turn: ranged attacks and spells against him have disadvantage, and the first hit he takes in that time deals half damage. Area damage still lands normally."
    },
    {
      "name": "The Forgotten Court",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Secret boss of the forgotten kingdom in Kernunos's forest, for a level 5 party: HP 2,400, AC 16, size 3x3, never moves (can't be pushed, pulled or knocked prone). Roll a d6 (1-6 in this order). He still believes he rules: a hero who addresses him as king (\"Your Majesty\") before the fight starts earns the party one free round while he monologues about his kingdom. At 0 HP the throne wakes: phase 2."
    }
  ],
  "Cadmus the Exhumed: phase 2 (the throne wakes)": [
    {
      "name": "Greatsword Sweep",
      "dice": "2d6",
      "range": 3,
      "target": "a",
      "text": "Greatsword Arm. No attack roll: the giant hand sweeps the greatsword in a full circle, hitting every hero within 3 squares. DEX save for half. Dodge only. Gone once the Greatsword Arm is destroyed (reroll)."
    },
    {
      "name": "Greatsword Cleave",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "Greatsword Arm. Attack roll vs one hero up to 3 squares away: the greatsword comes down. Can be parried, but a parry still takes half. Gone once the Greatsword Arm is destroyed (reroll)."
    },
    {
      "name": "Grasping Hand",
      "dice": "0",
      "range": 3,
      "target": "s",
      "text": "Great Hand. No damage: the huge clawed hand grabs one hero up to 3 squares away. STR save against 10 + his attack bonus or grabbed: restrained, 1d6 at the start of each of their turns, until a STR check (action) frees them or the Great Hand is destroyed. Only one hero at a time. Dodge Roll beaten = not grabbed. Gone once the Great Hand is destroyed (reroll)."
    },
    {
      "name": "Crush",
      "dice": "3d6",
      "range": 3,
      "target": "s",
      "text": "Great Hand. The hand squeezes the hero it holds: damage, no attack roll, no save, no reaction possible. If nobody is grabbed, he uses Grasping Hand instead. Gone once the Great Hand is destroyed (reroll)."
    },
    {
      "name": "Spears of the Host",
      "dice": "1d8",
      "range": 2,
      "target": "s",
      "text": "Corpse Host. The dead soldiers fused into the throne stab: one attack roll each against up to two different heroes within 2 squares (the same hero if only one is in reach, twice). Each can be parried or dodged separately. Gone once the Corpse Host is destroyed (reroll)."
    },
    {
      "name": "Mutiny of the Dead",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "The throne turns on its own king: Cadmus takes the damage (x10, no roll, no save) as his own dead claw at him, and nothing else happens this action. His tragedy, decided by the dice. Can't happen once all three parts are destroyed (he's alone then: reroll)."
    },
    {
      "name": "The Throne Wakes",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Phase 2: HP 2,000, AC 15, still never moves. Three actions per turn: roll a d6 for each, one after the other (1-6 in this order). Three breakable parts, each targeted on its own: the Greatsword Arm (AC 15, 300 HP), the Great Hand (AC 14, 250 HP) and the Corpse Host (AC 13, 300 HP). Damage to a part doesn't hurt Cadmus. A destroyed part's moves are rerolled, and each destroyed part costs him one action per turn (all three gone: 1 action, and his only move is Royal Blade from phase 1). Killing Cadmus ends everything: the throne falls still."
    }
  ],
  "Aldrich: phase 1 (devourer, secret)": [
    {
      "name": "Gilded Spear",
      "dice": "1d10",
      "range": 3,
      "target": "s",
      "text": "His light attack: the golden spear thrusts at one hero up to 3 squares away. Attack roll. Can be parried."
    },
    {
      "name": "Spear of the Devourer",
      "dice": "2d10",
      "range": 8,
      "target": "a",
      "text": "His heavy attack, no attack roll: he hurls a spear of golden light along a straight 8-square line from him. Every hero in the line makes a DEX save: half on a success. Dodge only. It returns to his hand."
    },
    {
      "name": "Rain of Gold",
      "dice": "2d8",
      "range": 10,
      "target": "a",
      "text": "Telegraphed: he raises the spear and marks three 2x2 areas within 10 squares (show them). At the start of his next turn golden arrows rain on each: everyone inside takes the damage, no save; Dodge Roll halves it. Leaving the marked areas avoids it completely. Fizzles if he is stunned or killed first. Never twice in a row."
    },
    {
      "name": "Engulf",
      "dice": "2d6",
      "range": 1,
      "target": "s",
      "text": "The ooze surges over one adjacent hero: STR save against 10 + his attack bonus or swallowed: inside him, restrained, can't be targeted, and takes the damage as acid at the start of each of their turns. They escape with a STR check (action), or are spat out when allies deal 200 damage to him in one round. Only one hero at a time. Dodge Roll beaten = not swallowed. Can't be parried."
    },
    {
      "name": "Hymn of the Choir",
      "dice": "1d8",
      "range": 20,
      "target": "a",
      "text": "No damage. His four hooded choir members sing: he heals the dice x10 for each choir member still alive. Killing the choir stops it; with none left, he uses Devour instead."
    },
    {
      "name": "Devour",
      "dice": "2d6",
      "range": 4,
      "target": "a",
      "text": "No attack roll: his hunger pulls at every hero within 4 squares. CON save for half. He heals half of the total damage dealt. Can't be dodged or parried."
    },
    {
      "name": "The Devourer's Feast",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Secret boss beneath the golden palace in the Sky mountains, for a level 7 party: HP 2,800, AC 17, size 3x3, slides 4 squares a turn (can't be pushed or pulled). Roll a d6 (1-6 in this order). Four hooded choir members stand around the arena (the Church Chorister singer set: AC 12, 150 HP each, they don't attack; a silenced, grappled or prone one doesn't count): while they live, Hymn of the Choir heals him. For a harder fight, add the two sword Choristers (Church Chorister, sword set), who step in front of attacks on the choir. GOLD MARKS (the Congregation's Blessing of Gold): Devour heals him the full damage it deals to a hero with a Gold Mark, not half. At 0 HP the gods he devoured break through: phase 2."
    }
  ],
  "Aldrich: phase 2 (the gods break through)": [
    {
      "name": "Godflesh Lash",
      "dice": "1d10",
      "range": 3,
      "target": "s",
      "text": "His light attack: an ooze tendril full of golden hands lashes one hero up to 3 squares away. Attack roll. Can be parried."
    },
    {
      "name": "Molten Gold",
      "dice": "3d6",
      "range": 4,
      "target": "a",
      "text": "His heavy attack, no attack roll: he vomits molten gold in a 4-square cone. DEX save: fail = full damage and slowed (half speed) until the end of their next turn; save = half damage, not slowed. Dodge only."
    },
    {
      "name": "Stolen Miracle",
      "dice": "2d8",
      "range": 20,
      "target": "a",
      "text": "He calls on a god he swallowed: roll a d3. 1 Sun: every hero he can see takes the damage as radiant, DEX save for half. 2 Storm: lightning jumps across 3 heroes of his choice, 2d6 each, DEX save for half each. 3 Moon: no damage, he heals 300. Dodge only."
    },
    {
      "name": "Gorge",
      "dice": "3d8",
      "range": 1,
      "target": "s",
      "text": "Only against an adjacent hero who is slowed (Molten Gold slows) or prone: attack roll with advantage. On a hit, damage and he heals all of it. If nobody adjacent is slowed or prone, he uses Godflesh Lash instead."
    },
    {
      "name": "Golden Deluge",
      "dice": "3d8",
      "range": 20,
      "target": "a",
      "text": "Telegraphed: the gods inside him start to shine (announce it). At the start of his next turn, every hero more than 3 squares from him takes the damage as radiant, no save; Dodge Roll halves it. Heroes within 3 squares are safe: the only shelter is next to him. Fizzles if he is stunned or killed first. Never twice in a row."
    },
    {
      "name": "Escaping Gods",
      "dice": "1d8",
      "range": 20,
      "target": "s",
      "text": "Passive, at the start of each of his turns: a golden god-hand tears out of him and strikes a random hero (roll among the living), no attack roll, no save; Dodge Roll can halve it. It's the gods fighting their way out, not him."
    },
    {
      "name": "Hunger Unending",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Phase 2: HP 2,200, AC 16, slides 4 squares. Roll a d6: 1 Godflesh Lash, 2 Molten Gold, 3 Stolen Miracle, 4 Gorge, 5 Golden Deluge, 6 Godflesh Lash. Weakness: every Golden ability deals +50% damage to him (the Golden power is stolen divinity, the thing he is choking on). Crimson abilities don't. Any swallowed hero is spat out when phase 2 begins."
    }
  ],
  "Tenjin: phase 1 (shard warden, secret)": [
    {
      "name": "Cleaver Cut",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "His light attack: the great cleaver slashes one hero up to 2 squares away. Attack roll. Can be parried."
    },
    {
      "name": "Oni Cleave",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "His heavy attack: an overhead cleave on one hero up to 2 squares away. Attack roll. Can be parried, but a parry still takes half."
    },
    {
      "name": "Iai Stance",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "No damage now: he sheathes and waits. Until the start of his next turn, the first hero who attacks him in melee is cut first: they take the damage (DEX save for half) before their attack, and that attack has disadvantage. Ends after that one counter. Ranged attacks and spells don't trigger it."
    },
    {
      "name": "Thunderclap",
      "dice": "2d6",
      "range": 2,
      "target": "a",
      "text": "No attack roll: he stamps and thunder bursts around him, hitting every hero within 2 squares. CON save: fail = damage and no reaction (no Dodge Roll or Parry) until the start of their next turn; save = half damage, reaction kept. Can't be parried."
    },
    {
      "name": "Shard Bolt",
      "dice": "2d8",
      "range": 10,
      "target": "s",
      "text": "Attack roll vs one hero up to 10 squares away: red lightning from the crystal shard in his hand. On a hit, damage and the hero is marked: his next attack against them has advantage. Dodge only."
    },
    {
      "name": "Crystal Oath",
      "dice": "2d10",
      "range": 20,
      "target": "s",
      "text": "Passive reaction, once per round: when a hero touches or attacks the great red crystal, he dashes to them at once (doesn't provoke) and makes an Oni Cleave (attack roll, a parry still takes half). The crystal can't be harmed while he stands."
    },
    {
      "name": "Warden of the Shard",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Secret boss of Odi'ram's lands, guarding the red crystal, for a level 8 party: HP 2,600, AC 18, size 3x3, speed 6. Roll a d6: 1 Cleaver Cut, 2 Oni Cleave, 3 Iai Stance, 4 Thunderclap, 5 Shard Bolt, 6 Cleaver Cut. At 0 HP he crushes the shard in his hand and takes its power: phase 2."
    }
  ],
  "Tenjin: phase 2 (red thunder)": [
    {
      "name": "Thunder Cleaver",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "His light attack: the cleaver crackling with red lightning, at one hero up to 2 squares away. Attack roll; on a hit, damage plus 1d6 lightning. A parry stops the steel but not the lightning: a beaten parry still takes the 1d6."
    },
    {
      "name": "Raijin Leap",
      "dice": "2d10",
      "range": 6,
      "target": "s",
      "text": "His heavy attack, no attack roll: he leaps up to 6 squares onto one hero (doesn't provoke). DEX save: fail = full damage and knocked prone; save = half, not prone. Dodge only."
    },
    {
      "name": "Crimson Chain",
      "dice": "2d6",
      "range": 6,
      "target": "a",
      "text": "No attack roll: red lightning strikes one hero up to 6 squares away, then jumps to every other hero within 2 squares of the last one hit, and on (each hero at most once). Each makes a DEX save for half. Dodge only. Spread out to stop the chain."
    },
    {
      "name": "Shard Storm",
      "dice": "1d10",
      "range": 20,
      "target": "a",
      "text": "No attack roll: the shards orbiting him fly out at 3 random heroes (the same hero can be picked more than once). Each hit is the damage, no save; Dodge Roll avoids one shard (beaten) or halves it. Can't be parried."
    },
    {
      "name": "Final Draw",
      "dice": "4d10",
      "range": 8,
      "target": "s",
      "text": "Telegraphed: he sheathes and goes completely still (announce it, and the hero it's aimed at: the one who dealt him the most damage). At the start of his next turn he draws and strikes that hero if they are within 8 squares: no attack roll, no save. Only a Dodge Roll (beaten = no damage) or a Parry (beaten = half) helps, or an ally standing in the straight line between them takes the cut instead. Fizzles if he is stunned or killed first. Never twice in a row."
    },
    {
      "name": "Red Thunder",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Phase 2: HP 2,000, AC 17, size 3x3, speed 6. Red lightning crackles over him and the crystal's fragments orbit him. Roll a d6: 1 Thunder Cleaver, 2 Raijin Leap, 3 Crimson Chain, 4 Shard Storm, 5 Final Draw, 6 Thunder Cleaver. Crystal Oath ends (the crystal is broken). His lightning is red, not gold: it is not the Golden power."
    }
  ],
  "Nameless King: phase 1 (storm rider)": [
    {
      "name": "Skyward Lance",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away: a spear thrust from the dragon’s back. Can be parried."
    },
    {
      "name": "Tail Sweep",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "No attack roll: the dragon’s tail sweeps every hero within 2 squares. DEX save for half; fail also knocks prone. Dodge only."
    },
    {
      "name": "Storm Breath",
      "dice": "4d8",
      "range": 6,
      "target": "a",
      "text": "Telegraphed: the dragon inhales the turn before (announce the line). Next turn: a 6-square line of lightning, DEX save for half. Leaving the line avoids it; Dodge Roll works; can’t be parried. Fizzles if the dragon is stunned first. Its lightning is golden: a hero who takes any damage from it is Stormmarked. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    },
    {
      "name": "Coiling Gale",
      "dice": "0",
      "range": 3,
      "target": "a",
      "text": "No damage. Every hero within 3 squares is pushed 2 squares away from him (STR save resists). A pushed hero into a wall stops. Sets up the breath: he usually breathes next."
    },
    {
      "name": "Thunder Dive",
      "dice": "5d8",
      "range": 4,
      "target": "a",
      "text": "Telegraphed: they fly up and leave the board for a turn (no one can target them; mark their shadow). Start of their next turn: they crash down. Everyone within 4 squares of the shadow takes the damage, DEX save for half. Dodge only. Leaving the area avoids it."
    }
  ],
  "Nameless King: phase 2 (on foot)": [
    {
      "name": "King's Thrust",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away: his bread-and-butter duelist thrust. Can be parried."
    },
    {
      "name": "Storm's Wager",
      "dice": "0",
      "range": 2,
      "target": "s",
      "text": "No damage now. He spins the spear; roll a d4 in the open so the players see it: 1 Thunder Lance, 2 Spear Hurl, 3 Storm Vault, 4 Crowned in Lightning. The chosen move happens on his next action. The roll is the tell: heroes get their turns to react."
    },
    {
      "name": "Wager: Thunder Lance",
      "dice": "3d8",
      "range": 6,
      "target": "a",
      "text": "Wager 1: a straight 6-square line of lightning from him. DEX save for half. Dodge only, can’t be parried. A hero who takes any damage from it is Stormmarked. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    },
    {
      "name": "Wager: Spear Hurl",
      "dice": "2d10",
      "range": 8,
      "target": "s",
      "text": "Wager 2: attack roll vs one hero up to 8 squares away. Can be parried. The spear returns to his hand at the end of his turn; until then he has no King’s Thrust."
    },
    {
      "name": "Wager: Storm Vault",
      "dice": "3d8",
      "range": 4,
      "target": "a",
      "text": "Wager 3: he leaps up to 4 squares (doesn’t provoke) and lands; every hero within 2 squares of the landing takes the damage, DEX save for half. Dodge only."
    },
    {
      "name": "Wager: Crowned in Lightning",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "Wager 4: no damage now. His next attack that hits deals +2d6 lightning, and until it hits his Lightning Reprisal strikes twice. Ends when that attack hits, or when he changes phase."
    },
    {
      "name": "Twin Thrust",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Two attack rolls, one after the other, vs the same hero up to 2 squares away (or a second hero if the first falls). Each hit is 2d8. Each is parried or dodged separately (two reactions, two stamina costs)."
    },
    {
      "name": "Sweeping Arc",
      "dice": "2d10",
      "range": 2,
      "target": "a",
      "text": "No attack roll: a full circle hitting every hero within 2 squares. DEX save for half. A parry can’t stop it (area). Punishes heroes crowding him."
    },
    {
      "name": "Lunging Pierce",
      "dice": "3d10",
      "range": 4,
      "target": "s",
      "text": "Telegraphed by a low stance (announce it). Next turn he dashes 3 squares in a straight line (doesn’t provoke), then makes an attack roll vs the hero at the end. Can be parried. Moving out of his line in between makes it miss."
    },
    {
      "name": "Sovereign's Theft",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away. On a hit: damage, and he steals the hero’s main element (fire, ice, poison...) for 2 rounds: the hero’s abilities lose that element’s extra effect, and his spear attacks deal +1d6 of it. A hero with no element just takes the damage. Can be parried (no damage, nothing stolen)."
    },
    {
      "name": "Lightning Reprisal",
      "dice": "2d8",
      "range": 12,
      "target": "s",
      "text": "Reaction, once per round, costs him nothing: when a hero more than 2 squares away hits him (arrow, bolt or spell), he hurls a bolt back at that hero: attack roll, 2d8 on a hit. Dodge only. Melee hits never trigger it. On a hit the hero is Stormmarked. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    }
  ],
  "Nameless King: phase 3 (cloud dragon)": [
    {
      "name": "King's Thrust",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away: his bread-and-butter duelist thrust. Can be parried."
    },
    {
      "name": "Storm's Wager",
      "dice": "0",
      "range": 2,
      "target": "s",
      "text": "No damage now. He spins the spear; roll a d4 in the open so the players see it: 1 Thunder Lance, 2 Spear Hurl, 3 Storm Vault, 4 Crowned in Lightning. The chosen move happens on his next action. The roll is the tell: heroes get their turns to react."
    },
    {
      "name": "Wager: Thunder Lance",
      "dice": "3d8",
      "range": 6,
      "target": "a",
      "text": "Wager 1: a straight 6-square line of lightning from him. DEX save for half. Dodge only, can’t be parried. A hero who takes any damage from it is Stormmarked. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    },
    {
      "name": "Wager: Spear Hurl",
      "dice": "2d10",
      "range": 8,
      "target": "s",
      "text": "Wager 2: attack roll vs one hero up to 8 squares away. Can be parried. The spear returns to his hand at the end of his turn; until then he has no King’s Thrust."
    },
    {
      "name": "Wager: Storm Vault",
      "dice": "3d8",
      "range": 4,
      "target": "a",
      "text": "Wager 3: he leaps up to 4 squares (doesn’t provoke) and lands; every hero within 2 squares of the landing takes the damage, DEX save for half. Dodge only."
    },
    {
      "name": "Wager: Crowned in Lightning",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "Wager 4: no damage now. His next attack that hits deals +2d6 lightning, and until it hits his Lightning Reprisal strikes twice. Ends when that attack hits, or when he changes phase."
    },
    {
      "name": "Twin Thrust",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Two attack rolls, one after the other, vs the same hero up to 2 squares away (or a second hero if the first falls). Each hit is 2d8. Each is parried or dodged separately (two reactions, two stamina costs)."
    },
    {
      "name": "Sweeping Arc",
      "dice": "2d10",
      "range": 2,
      "target": "a",
      "text": "No attack roll: a full circle hitting every hero within 2 squares. DEX save for half. A parry can’t stop it (area). Punishes heroes crowding him."
    },
    {
      "name": "Lunging Pierce",
      "dice": "3d10",
      "range": 4,
      "target": "s",
      "text": "Telegraphed by a low stance (announce it). Next turn he dashes 3 squares in a straight line (doesn’t provoke), then makes an attack roll vs the hero at the end. Can be parried. Moving out of his line in between makes it miss."
    },
    {
      "name": "Sovereign's Theft",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away. On a hit: damage, and he steals the hero’s main element (fire, ice, poison...) for 2 rounds: the hero’s abilities lose that element’s extra effect, and his spear attacks deal +1d6 of it. A hero with no element just takes the damage. Can be parried (no damage, nothing stolen)."
    },
    {
      "name": "Lightning Reprisal",
      "dice": "2d8",
      "range": 12,
      "target": "s",
      "text": "Reaction, once per round, costs him nothing: when a hero more than 2 squares away hits him (arrow, bolt or spell), he hurls a bolt back at that hero: attack roll, 2d8 on a hit. Dodge only. Melee hits never trigger it. On a hit the hero is Stormmarked. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    },
    {
      "name": "Shape the Storm",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Phase 3 opener (his action, no damage): he shapes Shōryū, a cloud dragon, out of the storm. It can’t be targeted or destroyed; it only acts through Cloud Dragon’s Judgement."
    },
    {
      "name": "Cloud Dragon's Judgement",
      "dice": "3d8",
      "range": 20,
      "target": "a",
      "text": "At the end of each of his turns, the cloud dragon marks 3 squares (show them). At the end of his next turn lightning strikes them: anyone on a marked square takes the damage, DEX save for half. Leaving the square avoids it completely. A hero who takes any damage from it is Stormmarked. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    }
  ],
  "Odi'ram: phase 1 (titan)": [
    {
      "name": "Embers",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive. Every time a hero takes fire damage (a parry’s chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; standing in a safe spot (obsidian or water) at the end of the round removes 1 more."
    },
    {
      "name": "Molten Cleave",
      "dice": "4d10",
      "range": 3,
      "target": "a",
      "text": "Telegraphed: he raises the sword the turn before (announce the arc: everything within 3 squares in front of him). Next turn it falls: full damage to every hero in the arc. Parry: half damage and 1 Ember. Dodge Roll missed by exactly 1: half damage; missed by more: full. Leaving the arc avoids it."
    },
    {
      "name": "Titan's Stride",
      "dice": "3d8",
      "range": 2,
      "target": "a",
      "text": "No attack roll: he steps forward 1 square; every hero in the 2 squares in front of him takes the damage and makes a STR save: fail = knocked prone. Fire: 1 Ember. Dodge only."
    },
    {
      "name": "Primordial Slam",
      "dice": "5d10",
      "range": 4,
      "target": "a",
      "text": "Telegraphed: he plants the sword (announce it). Next turn the ground erupts in a ring 4 squares around him: every hero in it takes the damage, no save. Dodge only. Heroes on a safe spot are spared completely."
    },
    {
      "name": "Burning Furrow",
      "dice": "3d8",
      "range": 8,
      "target": "a",
      "text": "No attack roll: a straight 8-square line of fire from him. DEX save for half. The line keeps burning for 2 rounds: anyone who starts their turn on it gains 1 Ember. Dodge only."
    },
    {
      "name": "Brand of Wrath",
      "dice": "2d10",
      "range": 6,
      "target": "s",
      "text": "Attack roll vs one hero up to 6 squares away: a hurled chunk of burning rock. On a hit: damage and 2 Embers. Dodge only (fire can’t be parried)."
    },
    {
      "name": "Ash Fall",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "No damage. Ash rains over the whole arena: every hero not on a safe spot gains 1 Ember."
    }
  ],
  "Odi'ram: phase 2 (unbound)": [
    {
      "name": "Embers",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive. Every time a hero takes fire damage (a parry’s chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; standing in a safe spot (obsidian or water) at the end of the round removes 1 more."
    },
    {
      "name": "Blazing Flurry",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "Armour shed, he attacks twice a turn with no telegraph. Attack roll vs one hero up to 3 squares away: a fast slash. Can be parried (the parry still gives 1 Ember)."
    },
    {
      "name": "Wildfire Sweep",
      "dice": "2d10",
      "range": 3,
      "target": "a",
      "text": "No attack roll: a wide burning arc, everything within 3 squares in front of him. DEX save for half. 1 Ember on a fail. Dodge only."
    },
    {
      "name": "Burning Lunge",
      "dice": "3d8",
      "range": 5,
      "target": "s",
      "text": "He bounds up to 5 squares (doesn’t provoke), then makes an attack roll vs the hero he lands next to. Can be parried (1 Ember on the parry)."
    },
    {
      "name": "Inferno Gust",
      "dice": "2d6",
      "range": 3,
      "target": "a",
      "text": "No attack roll: a beat of his wings hits everyone within 3 squares in front of him: damage, pushed 2 squares, and 1 Ember. STR save: half damage, not pushed (Ember stays)."
    },
    {
      "name": "Flame Burst",
      "dice": "0",
      "range": 3,
      "target": "a",
      "text": "No damage. Fire erupts from his body: every hero within 3 squares gains 1 Ember. Can’t be dodged or parried."
    },
    {
      "name": "Kindle",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "No damage. He roars: every hero gains 1 Ember, wherever they are. Once every 3 rounds; reroll if used in the last 2 rounds."
    },
    {
      "name": "Furnace Heart",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "Passive. Each time a hero’s Embers burst, he heals 2d10 (x10)."
    }
  ],
  "Odi'ram: phase 3 (blue fire)": [
    {
      "name": "Embers",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, blue fire. Embers now burst at 2 instead of 4, for 15% of max HP (no save), then reset to 0. Removal unchanged: no fire damage this round = -1, safe spot at the end of the round = -1 more. THE CHOICE (GM rule): at 5% HP (70) he stops attacking and kneels. The heroes either finish him or let him put out his own fire (he lives as a stone god); see the Muspelheim story, beat 11."
    },
    {
      "name": "Boiling Ground",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Phase 3 rule: at the start of each round, the GM picks one safe spot and it boils away for the rest of the fight. A hero standing on it is not hurt but loses the spot."
    },
    {
      "name": "Azure Cleave",
      "dice": "6d10",
      "range": 3,
      "target": "a",
      "text": "Telegraphed: his great blow returns in blue fire (announce the arc, within 3 squares in front of him). Next turn: full damage and 1 Ember to everyone in it. Dodge only, no parry. Leaving the arc avoids it."
    },
    {
      "name": "Sun's Collapse",
      "dice": "8d8",
      "range": 20,
      "target": "a",
      "text": "Once per fight. Telegraphed for 2 turns (announce it twice), then the whole arena erupts: every hero takes the damage, no save. Heroes on a safe spot take half. Dodge Roll can’t help (there is nowhere to roll). Fizzles if he is killed first."
    },
    {
      "name": "Blazing Flurry",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "Armour shed, he attacks twice a turn with no telegraph. Attack roll vs one hero up to 3 squares away: a fast slash. Can be parried (the parry still gives 1 Ember)."
    },
    {
      "name": "Wildfire Sweep",
      "dice": "2d10",
      "range": 3,
      "target": "a",
      "text": "No attack roll: a wide burning arc, everything within 3 squares in front of him. DEX save for half. 1 Ember on a fail. Dodge only."
    },
    {
      "name": "Burning Lunge",
      "dice": "3d8",
      "range": 5,
      "target": "s",
      "text": "He bounds up to 5 squares (doesn’t provoke), then makes an attack roll vs the hero he lands next to. Can be parried (1 Ember on the parry)."
    },
    {
      "name": "Inferno Gust",
      "dice": "2d6",
      "range": 3,
      "target": "a",
      "text": "No attack roll: a beat of his wings hits everyone within 3 squares in front of him: damage, pushed 2 squares, and 1 Ember. STR save: half damage, not pushed (Ember stays)."
    },
    {
      "name": "Flame Burst",
      "dice": "0",
      "range": 3,
      "target": "a",
      "text": "No damage. Fire erupts from his body: every hero within 3 squares gains 1 Ember. Can’t be dodged or parried."
    },
    {
      "name": "Kindle",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "No damage. He roars: every hero gains 1 Ember, wherever they are. Once every 3 rounds; reroll if used in the last 2 rounds."
    },
    {
      "name": "Furnace Heart",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "Passive. Each time a hero’s Embers burst, he heals 2d10 (x10)."
    }
  ],
  "Xibalba: phase 1 (rift)": [
    {
      "name": "Gravity Field",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, at the start of each round: heroes more than 4 squares away are pulled 1 square toward her; heroes next to her are pushed out to 2 squares away. A STR save resists each move. Flying or anchored (holding a pillar) heroes are unaffected."
    },
    {
      "name": "Void Rend",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero in front of her: a claw that tears space. Can be parried."
    },
    {
      "name": "Wing Buffet",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "No attack roll: her wings strike every hero beside her (within 2 squares, to her sides). Damage, and STR save or pushed 2 squares. A save = half damage, no push. Dodge only."
    },
    {
      "name": "Spiked Tail",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "Attack roll vs one hero behind her, up to 3 squares away. +2d6 if the hero is exactly 3 squares away (the spiked tip). Can be parried."
    },
    {
      "name": "Gravity Lance",
      "dice": "3d8",
      "range": 8,
      "target": "s",
      "text": "Attack roll vs one hero up to 8 squares away: a beam of compressed void. On a hit: damage and pulled 2 squares toward her (no save). Dodge only (a beam)."
    },
    {
      "name": "Collapse Point",
      "dice": "4d8",
      "range": 6,
      "target": "a",
      "text": "Telegraphed: she marks a square up to 6 squares away. At the start of her next turn a tiny black hole implodes there: everyone within 2 squares is first pulled 1 square toward it, then takes the damage, DEX save for half. Dodge only."
    },
    {
      "name": "Null Veil",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "No damage. She half-fades: every attack against her has disadvantage until the start of her next turn. Area effects and saves are not affected."
    }
  ],
  "Xibalba: phase 2 (brood)": [
    {
      "name": "Gravity Field",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, at the start of each round: heroes more than 4 squares away are pulled 1 square toward her; heroes next to her are pushed out to 2 squares (STR save resists). Phase 2: a hero who was pulled also has -10 ft (2 squares) speed this round. All her limbs can now strike whoever is in front of her."
    },
    {
      "name": "Void Rend",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero in front of her: a claw that tears space. Can be parried."
    },
    {
      "name": "Wing Buffet",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "No attack roll: her wings strike every hero beside her (within 2 squares, to her sides). Damage, and STR save or pushed 2 squares. A save = half damage, no push. Dodge only."
    },
    {
      "name": "Spiked Tail",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "Attack roll vs one hero behind her, up to 3 squares away. +2d6 if the hero is exactly 3 squares away (the spiked tip). Can be parried."
    },
    {
      "name": "Void Spawn",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "Every 2 rounds, 2 voidlings appear next to her (never more than 4 on the field). Each: 15 HP (x10 = 150), AC 12, 1d8 bite. When one dies it bursts: heroes next to it are pulled 1 square toward where it died."
    },
    {
      "name": "Rift Step",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "No damage. She teleports up to 8 squares through a rift (doesn’t provoke). Her next attack, before the end of her next turn, has advantage."
    },
    {
      "name": "Crushing Orbit",
      "dice": "3d10",
      "range": 4,
      "target": "a",
      "text": "No attack roll: every hero within 4 squares is swung 2 squares around her (her choice of direction) and takes the damage. STR save for half, not moved. Dodge only."
    },
    {
      "name": "Tail Launch",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "Attack roll vs one hero up to 3 squares away. On a hit: damage, and STR save or thrown into the air. Airborne: they can’t move or attack, only Dodge Roll (at disadvantage). They fall at the end of her turn unless Wing Smash or Void Fist hits them first. Can be parried (no launch)."
    },
    {
      "name": "Wing Smash",
      "dice": "3d8",
      "range": 3,
      "target": "s",
      "text": "Follow-up, only against an airborne hero: attack roll. On a hit: damage, they land prone 2 squares away. They may Dodge Roll mid-air at disadvantage; no parry in the air."
    },
    {
      "name": "Void Fist",
      "dice": "3d10",
      "range": 3,
      "target": "s",
      "text": "Follow-up, only against an airborne hero: attack roll. On a hit: slammed into the ground, damage and prone. They may Dodge Roll mid-air at disadvantage; no parry in the air."
    },
    {
      "name": "Tail Impale",
      "dice": "3d8",
      "range": 3,
      "target": "s",
      "text": "Attack roll vs one hero up to 3 squares away, over her shoulder. On a hit: damage and pinned: restrained, 1d6 at the start of each of their turns, until a STR save at the start of their turn succeeds. Can be parried (no pin)."
    }
  ],
  "Xibalba: phase 3 (singularity)": [
    {
      "name": "Gravity Field",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, singularity: the pull is 2 squares, heroes move at half speed while within 6 squares of her, and the STR save has disadvantage. Anchored heroes (holding a pillar) are unaffected. She makes two limb attacks a turn, and Tail Launch’s follow-up is free (no extra action)."
    },
    {
      "name": "Abyssal Maw",
      "dice": "6d8",
      "range": 3,
      "target": "a",
      "text": "Telegraphed: she opens a black hole in her chest (announce it). From then on, at the end of each hero’s turn, a hero within 3 squares takes the damage unless anchored to a pillar. Lasts until the start of her next turn."
    },
    {
      "name": "Starless Night",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "No damage. The light dies for 2 rounds: every hero sees only 2 squares (can’t target anything further), and voidlings have advantage on their bites."
    },
    {
      "name": "Gravity Crush",
      "dice": "4d10",
      "range": 6,
      "target": "s",
      "text": "No attack roll: one hero up to 6 squares away is crushed by their own weight. STR save: fail = full damage, prone and restrained for 1 round; save = half, no conditions. Can’t be parried or dodged."
    },
    {
      "name": "Void Rend",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero in front of her: a claw that tears space. Can be parried."
    },
    {
      "name": "Wing Buffet",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "No attack roll: her wings strike every hero beside her (within 2 squares, to her sides). Damage, and STR save or pushed 2 squares. A save = half damage, no push. Dodge only."
    },
    {
      "name": "Spiked Tail",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "Attack roll vs one hero behind her, up to 3 squares away. +2d6 if the hero is exactly 3 squares away (the spiked tip). Can be parried."
    },
    {
      "name": "Tail Launch",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "Attack roll vs one hero up to 3 squares away. On a hit: damage, and STR save or thrown into the air. Airborne: they can’t move or attack, only Dodge Roll (at disadvantage). They fall at the end of her turn unless Wing Smash or Void Fist hits them first. Can be parried (no launch)."
    },
    {
      "name": "Wing Smash",
      "dice": "3d8",
      "range": 3,
      "target": "s",
      "text": "Follow-up, only against an airborne hero: attack roll. On a hit: damage, they land prone 2 squares away. They may Dodge Roll mid-air at disadvantage; no parry in the air."
    },
    {
      "name": "Void Fist",
      "dice": "3d10",
      "range": 3,
      "target": "s",
      "text": "Follow-up, only against an airborne hero: attack roll. On a hit: slammed into the ground, damage and prone. They may Dodge Roll mid-air at disadvantage; no parry in the air."
    },
    {
      "name": "Tail Impale",
      "dice": "3d8",
      "range": 3,
      "target": "s",
      "text": "Attack roll vs one hero up to 3 squares away, over her shoulder. On a hit: damage and pinned: restrained, 1d6 at the start of each of their turns, until a STR save at the start of their turn succeeds. Can be parried (no pin)."
    },
    {
      "name": "Void Spawn",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "Every 2 rounds, 2 voidlings appear next to her (never more than 4 on the field). Each: 15 HP (x10 = 150), AC 12, 1d8 bite. When one dies it bursts: heroes next to it are pulled 1 square toward where it died."
    },
    {
      "name": "Rift Step",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "No damage. She teleports up to 8 squares through a rift (doesn’t provoke). Her next attack, before the end of her next turn, has advantage."
    },
    {
      "name": "Crushing Orbit",
      "dice": "3d10",
      "range": 4,
      "target": "a",
      "text": "No attack roll: every hero within 4 squares is swung 2 squares around her (her choice of direction) and takes the damage. STR save for half, not moved. Dodge only."
    }
  ],
  "Izat'al: phase 1 (sorceress)": [
    {
      "name": "The Contract",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Every boss who died gave her their power: Aethelric, Kernunos, the Nameless King and Xibalba always do. The Echo moves of Arachne and Odi’ram exist only if the party killed them. A spared boss’s token works once in this fight (a hero uses it as an action): Arachne’s silk restrains her for 1 round, no save; Odi’ram’s ember cancels one of her big attacks as it is announced. GOLDEN ABILITIES deal her no damage (her own power); True abilities (weapon tier 4) and the Hexblade's Crimson ones hurt her normally."
    },
    {
      "name": "Crystals",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Each region crystal the party destroyed weakens her for the whole fight. Fire: no regeneration (otherwise 30 HP at the start of each of her turns). Blue: AC 21 to 19. Green: loses her magic immunity (otherwise no spell ability can target her alone; area spells and weapons still reach her). Dark grey: loses immunity to poisoned and stunned. White: legendary resistances 5 to 2. Black (Xibalba’s): legendary actions 5 to 3."
    },
    {
      "name": "Gilded Talon",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away: golden claws. Can be parried."
    },
    {
      "name": "Golden Wave",
      "dice": "3d8",
      "range": 20,
      "target": "a",
      "text": "No attack roll: a wave of gold over the whole arena. Every hero makes a WIS save: fail = damage and loses their next reaction (no Dodge or Parry until it is spent) as a memory slips away; save = half damage, reaction kept. The Hexblade is immune (no damage, no save). Dodge only halves it."
    },
    {
      "name": "Soul Tithe",
      "dice": "2d8",
      "range": 8,
      "target": "s",
      "text": "Attack roll vs one hero up to 8 squares away. On a hit: damage, and she heals by the damage dealt. Dodge only (it is a soul, not a blow)."
    },
    {
      "name": "Forgetting",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. One hero up to 6 squares away makes a WIS save: fail = they pick one of their equipped abilities they can’t use until the end of their next turn. Dodge Roll and Parry can’t be forgotten."
    },
    {
      "name": "Echo: Absolute Zero",
      "dice": "6d8",
      "range": 8,
      "target": "a",
      "text": "Aethelric’s finisher, cast as a spell (toned down from 8d8). Telegraphed for 1 turn; every hero not behind full cover takes the damage, CON save for half. Dodge only halves."
    },
    {
      "name": "Echo: Plague Bloom",
      "dice": "6d6",
      "range": 10,
      "target": "a",
      "text": "Kernunos’s finisher, cast as a spell (toned down from 8d6). Every hero within 10 squares, CON save for half. Dodge only."
    },
    {
      "name": "Rime and Rot",
      "dice": "5d8",
      "range": 4,
      "target": "a",
      "text": "No attack roll: frozen roots burst within 4 squares of her. DEX save: fail = full damage, restrained until the end of their next turn and 1d8 rot at the start of each of their next 2 turns; save = half, nothing else. Dodge only."
    }
  ],
  "Izat'al: phase 2 (both spared)": [
    {
      "name": "The Contract",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Every boss who died gave her their power: Aethelric, Kernunos, the Nameless King and Xibalba always do. The Echo moves of Arachne and Odi’ram exist only if the party killed them. A spared boss’s token works once in this fight (a hero uses it as an action): Arachne’s silk restrains her for 1 round, no save; Odi’ram’s ember cancels one of her big attacks as it is announced. GOLDEN ABILITIES deal her no damage (her own power); True abilities (weapon tier 4) and the Hexblade's Crimson ones hurt her normally. PHASE 3: at half HP (2,000) she becomes the monster; keep this sheet and load the phase 3 set. If the heroes gave Briszt trophies, he bursts in first and her first phase 3 attack targets him: a hero who steps in front of him takes it, otherwise he dies (Alfheim story, beat 11)."
    },
    {
      "name": "Crystals",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Each region crystal the party destroyed weakens her for the whole fight. Fire: no regeneration (otherwise 30 HP at the start of each of her turns). Blue: AC 21 to 19. Green: loses her magic immunity (otherwise no spell ability can target her alone; area spells and weapons still reach her). Dark grey: loses immunity to poisoned and stunned. White: legendary resistances 5 to 2. Black (Xibalba’s): legendary actions 5 to 3."
    },
    {
      "name": "Crowned Fang",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away: the crowned head bites. Can be parried."
    },
    {
      "name": "Dominion Breath",
      "dice": "4d8",
      "range": 6,
      "target": "a",
      "text": "Roll a d6 in the open (the tell); that head breathes a 6-square cone. Everyone in it takes the damage, DEX save for half, plus on a failed save: 1 fire (1 Ember if Odi’ram died, else burning 1d6 for 1 round), 2 ice (slowed until the end of their next turn), 3 lightning (no reaction until their next turn), 4 poison (no healing for 1 round), 5 rot (1d8 at the start of their next 2 turns), 6 void (pulled 2 squares toward her). Dodge only."
    },
    {
      "name": "Sky-Fall",
      "dice": "4d8",
      "range": 6,
      "target": "a",
      "text": "Telegraphed: she rises (out of reach) and marks a spot up to 6 squares away. Next turn she dives: everyone within 2 squares of the spot takes the damage, DEX save for half. Dodge only; leaving the area avoids it."
    },
    {
      "name": "Golden Wave",
      "dice": "3d8",
      "range": 20,
      "target": "a",
      "text": "No attack roll: a wave of gold over the whole arena. Every hero makes a WIS save: fail = damage and loses their next reaction (no Dodge or Parry until it is spent) as a memory slips away; save = half damage, reaction kept. The Hexblade is immune (no damage, no save). Dodge only halves it."
    },
    {
      "name": "Soul Tithe",
      "dice": "2d8",
      "range": 8,
      "target": "s",
      "text": "Attack roll vs one hero up to 8 squares away. On a hit: damage, and she heals by the damage dealt. Dodge only (it is a soul, not a blow)."
    }
  ],
  "Izat'al: phase 2 (Arachne fell)": [
    {
      "name": "The Contract",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Every boss who died gave her their power: Aethelric, Kernunos, the Nameless King and Xibalba always do. The Echo moves of Arachne and Odi’ram exist only if the party killed them. A spared boss’s token works once in this fight (a hero uses it as an action): Arachne’s silk restrains her for 1 round, no save; Odi’ram’s ember cancels one of her big attacks as it is announced. GOLDEN ABILITIES deal her no damage (her own power); True abilities (weapon tier 4) and the Hexblade's Crimson ones hurt her normally. PHASE 3: at half HP (2,000) she becomes the monster; keep this sheet and load the phase 3 set. If the heroes gave Briszt trophies, he bursts in first and her first phase 3 attack targets him: a hero who steps in front of him takes it, otherwise he dies (Alfheim story, beat 11)."
    },
    {
      "name": "Crystals",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Each region crystal the party destroyed weakens her for the whole fight. Fire: no regeneration (otherwise 30 HP at the start of each of her turns). Blue: AC 21 to 19. Green: loses her magic immunity (otherwise no spell ability can target her alone; area spells and weapons still reach her). Dark grey: loses immunity to poisoned and stunned. White: legendary resistances 5 to 2. Black (Xibalba’s): legendary actions 5 to 3."
    },
    {
      "name": "Crowned Fang",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away: the crowned head bites. Can be parried."
    },
    {
      "name": "Dominion Breath",
      "dice": "4d8",
      "range": 6,
      "target": "a",
      "text": "Roll a d6 in the open (the tell); that head breathes a 6-square cone. Everyone in it takes the damage, DEX save for half, plus on a failed save: 1 fire (1 Ember if Odi’ram died, else burning 1d6 for 1 round), 2 ice (slowed until the end of their next turn), 3 lightning (no reaction until their next turn), 4 poison (no healing for 1 round), 5 rot (1d8 at the start of their next 2 turns), 6 void (pulled 2 squares toward her). Dodge only."
    },
    {
      "name": "Sky-Fall",
      "dice": "4d8",
      "range": 6,
      "target": "a",
      "text": "Telegraphed: she rises (out of reach) and marks a spot up to 6 squares away. Next turn she dives: everyone within 2 squares of the spot takes the damage, DEX save for half. Dodge only; leaving the area avoids it."
    },
    {
      "name": "Golden Wave",
      "dice": "3d8",
      "range": 20,
      "target": "a",
      "text": "No attack roll: a wave of gold over the whole arena. Every hero makes a WIS save: fail = damage and loses their next reaction (no Dodge or Parry until it is spent) as a memory slips away; save = half damage, reaction kept. The Hexblade is immune (no damage, no save). Dodge only halves it."
    },
    {
      "name": "Soul Tithe",
      "dice": "2d8",
      "range": 8,
      "target": "s",
      "text": "Attack roll vs one hero up to 8 squares away. On a hit: damage, and she heals by the damage dealt. Dodge only (it is a soul, not a blow)."
    },
    {
      "name": "Echo: The Bill Comes Due",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Arachne’s collecting finisher. Every hero bound by a contract thread (they made a deal with Arachne or failed a Silent Contract) loses one potion or takes 4d8, their choice. Can’t be dodged."
    },
    {
      "name": "Echo: Final Offer",
      "dice": "3d8",
      "range": 6,
      "target": "a",
      "text": "Arachne’s venom and webs in a 6-square cone (toned down from 4d8): DEX save for half; fail also slowed until the end of their next turn. Dodge only."
    }
  ],
  "Izat'al: phase 2 (Odi'ram fell)": [
    {
      "name": "The Contract",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Every boss who died gave her their power: Aethelric, Kernunos, the Nameless King and Xibalba always do. The Echo moves of Arachne and Odi’ram exist only if the party killed them. A spared boss’s token works once in this fight (a hero uses it as an action): Arachne’s silk restrains her for 1 round, no save; Odi’ram’s ember cancels one of her big attacks as it is announced. GOLDEN ABILITIES deal her no damage (her own power); True abilities (weapon tier 4) and the Hexblade's Crimson ones hurt her normally. PHASE 3: at half HP (2,000) she becomes the monster; keep this sheet and load the phase 3 set. If the heroes gave Briszt trophies, he bursts in first and her first phase 3 attack targets him: a hero who steps in front of him takes it, otherwise he dies (Alfheim story, beat 11)."
    },
    {
      "name": "Crystals",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Each region crystal the party destroyed weakens her for the whole fight. Fire: no regeneration (otherwise 30 HP at the start of each of her turns). Blue: AC 21 to 19. Green: loses her magic immunity (otherwise no spell ability can target her alone; area spells and weapons still reach her). Dark grey: loses immunity to poisoned and stunned. White: legendary resistances 5 to 2. Black (Xibalba’s): legendary actions 5 to 3."
    },
    {
      "name": "Crowned Fang",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away: the crowned head bites. Can be parried."
    },
    {
      "name": "Dominion Breath",
      "dice": "4d8",
      "range": 6,
      "target": "a",
      "text": "Roll a d6 in the open (the tell); that head breathes a 6-square cone. Everyone in it takes the damage, DEX save for half, plus on a failed save: 1 fire (1 Ember if Odi’ram died, else burning 1d6 for 1 round), 2 ice (slowed until the end of their next turn), 3 lightning (no reaction until their next turn), 4 poison (no healing for 1 round), 5 rot (1d8 at the start of their next 2 turns), 6 void (pulled 2 squares toward her). Dodge only."
    },
    {
      "name": "Sky-Fall",
      "dice": "4d8",
      "range": 6,
      "target": "a",
      "text": "Telegraphed: she rises (out of reach) and marks a spot up to 6 squares away. Next turn she dives: everyone within 2 squares of the spot takes the damage, DEX save for half. Dodge only; leaving the area avoids it."
    },
    {
      "name": "Golden Wave",
      "dice": "3d8",
      "range": 20,
      "target": "a",
      "text": "No attack roll: a wave of gold over the whole arena. Every hero makes a WIS save: fail = damage and loses their next reaction (no Dodge or Parry until it is spent) as a memory slips away; save = half damage, reaction kept. The Hexblade is immune (no damage, no save). Dodge only halves it."
    },
    {
      "name": "Soul Tithe",
      "dice": "2d8",
      "range": 8,
      "target": "s",
      "text": "Attack roll vs one hero up to 8 squares away. On a hit: damage, and she heals by the damage dealt. Dodge only (it is a soul, not a blow)."
    },
    {
      "name": "Echo: Sun's Collapse",
      "dice": "6d8",
      "range": 20,
      "target": "a",
      "text": "Odi’ram’s finisher (toned down from 8d8): telegraphed for 2 turns, then the arena erupts for everyone, no save. Safe spots take half. His Embers rule returns for this fight (burst at 4)."
    }
  ],
  "Izat'al: phase 2 (both fell)": [
    {
      "name": "The Contract",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Every boss who died gave her their power: Aethelric, Kernunos, the Nameless King and Xibalba always do. The Echo moves of Arachne and Odi’ram exist only if the party killed them. A spared boss’s token works once in this fight (a hero uses it as an action): Arachne’s silk restrains her for 1 round, no save; Odi’ram’s ember cancels one of her big attacks as it is announced. GOLDEN ABILITIES deal her no damage (her own power); True abilities (weapon tier 4) and the Hexblade's Crimson ones hurt her normally. PHASE 3: at half HP (2,000) she becomes the monster; keep this sheet and load the phase 3 set. If the heroes gave Briszt trophies, he bursts in first and her first phase 3 attack targets him: a hero who steps in front of him takes it, otherwise he dies (Alfheim story, beat 11)."
    },
    {
      "name": "Crystals",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Each region crystal the party destroyed weakens her for the whole fight. Fire: no regeneration (otherwise 30 HP at the start of each of her turns). Blue: AC 21 to 19. Green: loses her magic immunity (otherwise no spell ability can target her alone; area spells and weapons still reach her). Dark grey: loses immunity to poisoned and stunned. White: legendary resistances 5 to 2. Black (Xibalba’s): legendary actions 5 to 3."
    },
    {
      "name": "Crowned Fang",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away: the crowned head bites. Can be parried."
    },
    {
      "name": "Dominion Breath",
      "dice": "4d8",
      "range": 6,
      "target": "a",
      "text": "Roll a d6 in the open (the tell); that head breathes a 6-square cone. Everyone in it takes the damage, DEX save for half, plus on a failed save: 1 fire (1 Ember if Odi’ram died, else burning 1d6 for 1 round), 2 ice (slowed until the end of their next turn), 3 lightning (no reaction until their next turn), 4 poison (no healing for 1 round), 5 rot (1d8 at the start of their next 2 turns), 6 void (pulled 2 squares toward her). Dodge only."
    },
    {
      "name": "Sky-Fall",
      "dice": "4d8",
      "range": 6,
      "target": "a",
      "text": "Telegraphed: she rises (out of reach) and marks a spot up to 6 squares away. Next turn she dives: everyone within 2 squares of the spot takes the damage, DEX save for half. Dodge only; leaving the area avoids it."
    },
    {
      "name": "Golden Wave",
      "dice": "3d8",
      "range": 20,
      "target": "a",
      "text": "No attack roll: a wave of gold over the whole arena. Every hero makes a WIS save: fail = damage and loses their next reaction (no Dodge or Parry until it is spent) as a memory slips away; save = half damage, reaction kept. The Hexblade is immune (no damage, no save). Dodge only halves it."
    },
    {
      "name": "Soul Tithe",
      "dice": "2d8",
      "range": 8,
      "target": "s",
      "text": "Attack roll vs one hero up to 8 squares away. On a hit: damage, and she heals by the damage dealt. Dodge only (it is a soul, not a blow)."
    },
    {
      "name": "Echo: The Bill Comes Due",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Arachne’s collecting finisher. Every hero bound by a contract thread (they made a deal with Arachne or failed a Silent Contract) loses one potion or takes 4d8, their choice. Can’t be dodged."
    },
    {
      "name": "Echo: Final Offer",
      "dice": "3d8",
      "range": 6,
      "target": "a",
      "text": "Arachne’s venom and webs in a 6-square cone (toned down from 4d8): DEX save for half; fail also slowed until the end of their next turn. Dodge only."
    },
    {
      "name": "Echo: Sun's Collapse",
      "dice": "6d8",
      "range": 20,
      "target": "a",
      "text": "Odi’ram’s finisher (toned down from 8d8): telegraphed for 2 turns, then the arena erupts for everyone, no save. Safe spots take half. His Embers rule returns for this fight (burst at 4)."
    },
    {
      "name": "Cinder Web",
      "dice": "5d8",
      "range": 6,
      "target": "a",
      "text": "Both fell: burning webs span a 6-square area. DEX save: fail = full damage and bound (restrained), 1 Ember at the start of each turn bound, until a STR save (action) breaks free; save = half, not bound. The fire spreads along the threads: a hero next to a bound one also gains 1 Ember at the start of their turn."
    }
  ],
  "Izat'al: phase 3 (the monster)": [
    {
      "name": "The Contract",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Every boss who died gave her their power: Aethelric, Kernunos, the Nameless King and Xibalba always do. The Echo moves of Arachne and Odi’ram exist only if the party killed them. A spared boss’s token works once in this fight (a hero uses it as an action): Arachne’s silk restrains her for 1 round, no save; Odi’ram’s ember cancels one of her big attacks as it is announced. GOLDEN ABILITIES deal her no damage (her own power); True abilities (weapon tier 4) and the Hexblade's Crimson ones hurt her normally."
    },
    {
      "name": "Crystals",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Each region crystal the party destroyed weakens her for the whole fight. Fire: no regeneration (otherwise 30 HP at the start of each of her turns). Blue: AC 21 to 19. Green: loses her magic immunity (otherwise no spell ability can target her alone; area spells and weapons still reach her). Dark grey: loses immunity to poisoned and stunned. White: legendary resistances 5 to 2. Black (Xibalba’s): legendary actions 5 to 3."
    },
    {
      "name": "Echo: Cloud Dragon's Judgement",
      "dice": "3d8",
      "range": 20,
      "target": "a",
      "text": "Her son’s finisher: a twisted cloud dragon marks 3 squares at the end of her turn; at the end of her next turn lightning strikes them, DEX save for half. Leaving the squares avoids it."
    },
    {
      "name": "Echo: Abyssal Maw",
      "dice": "5d8",
      "range": 3,
      "target": "a",
      "text": "Her daughter's black hole, torn out of her: anyone ending their turn within 3 squares takes damage unless anchored (toned down from 6d8)."
    },
    {
      "name": "Storm Singularity",
      "dice": "3d8",
      "range": 6,
      "target": "a",
      "text": "No attack roll: every hero within 6 squares is pulled 2 squares toward her (STR save resists the pull), then lightning strikes each hero who was pulled for the damage, DEX save for half. Heroes who resisted the pull take nothing."
    },
    {
      "name": "The Last Breath",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "At 0 HP she does not fall: she begins to re-form at the start of her next turn (back to 10% HP). Only a hit from the blade while she is at 0 finishes her for good: it devours her soul. The blade is the Hexblade's; with no Hexblade in the party, it's the one Odi'ram gave them (or that they found in his forge), in whoever's hands carry it. Other damage does nothing while she is at 0."
    },
    {
      "name": "Crowned Fang",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away: the crowned head bites. Can be parried."
    },
    {
      "name": "Dominion Breath",
      "dice": "4d8",
      "range": 6,
      "target": "a",
      "text": "Roll a d6 in the open (the tell); that head breathes a 6-square cone. Everyone in it takes the damage, DEX save for half, plus on a failed save: 1 fire (1 Ember if Odi’ram died, else burning 1d6 for 1 round), 2 ice (slowed until the end of their next turn), 3 lightning (no reaction until their next turn), 4 poison (no healing for 1 round), 5 rot (1d8 at the start of their next 2 turns), 6 void (pulled 2 squares toward her). Dodge only."
    },
    {
      "name": "Sky-Fall",
      "dice": "4d8",
      "range": 6,
      "target": "a",
      "text": "Telegraphed: she rises (out of reach) and marks a spot up to 6 squares away. Next turn she dives: everyone within 2 squares of the spot takes the damage, DEX save for half. Dodge only; leaving the area avoids it."
    },
    {
      "name": "Golden Wave",
      "dice": "3d8",
      "range": 20,
      "target": "a",
      "text": "No attack roll: a wave of gold over the whole arena. Every hero makes a WIS save: fail = damage and loses their next reaction (no Dodge or Parry until it is spent) as a memory slips away; save = half damage, reaction kept. The Hexblade is immune (no damage, no save). Dodge only halves it."
    }
  ],
  "Niflheim: Revenant Phalanx": [
    {
      "name": "Phalanx Thrust",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: attack roll vs one hero up to 2 squares away (the spear reaches over an ally in front of it). Can be parried. On a miss: nothing."
    },
    {
      "name": "Shield Lock",
      "dice": "0",
      "range": 1,
      "target": "a",
      "text": "Passive, no action (if rolled, it uses Phalanx Thrust instead). While another Revenant Phalanx stands next to it, both get +2 AC and can't be pushed or knocked prone. A hero attacking from behind the line (the side away from the shields) ignores the +2. Split them up and they are ordinary soldiers. GM applies it."
    },
    {
      "name": "Phalanx Push",
      "dice": "1d6",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero with the coffin shield. On a hit: damage, and the hero is pushed 1 square straight back (no save). If a wall or another creature blocks the push, they fall prone instead. Can be parried (beaten parry: no damage, no push)."
    }
  ],
  "Niflheim: Revenant Courtier": [
    {
      "name": "Courtly Stab",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Her light attack: attack roll vs one adjacent hero with a dagger or rapier. Can be parried."
    },
    {
      "name": "Danse Macabre",
      "dice": "1d8",
      "range": 3,
      "target": "s",
      "text": "She whirls up to 3 squares (this movement never gives free attacks) and stabs one hero she ends next to: attack roll. If another Revenant Courtier is next to the same hero, the stab has advantage. Can be parried."
    },
    {
      "name": "Mourning Wail",
      "dice": "0",
      "range": 3,
      "target": "a",
      "text": "No damage, no attack roll. Every hero within 3 squares makes a WIS save against 10 + her attack bonus, or is frightened of her until the end of their next turn (disadvantage on attacks against her, can't move closer to her). Can't be dodged or parried (it's sound). Never twice in a row: roll again."
    }
  ],
  "Niflheim: Accursed Servant": [
    {
      "name": "Frenzied Claws",
      "dice": "1d6",
      "range": 1,
      "target": "s",
      "text": "Two claw attacks vs one adjacent hero, each with its own attack roll and damage. Each can be parried on its own. Servants come in numbers: three of them on one hero is six attacks."
    },
    {
      "name": "Cursed Wail",
      "dice": "0",
      "range": 2,
      "target": "a",
      "text": "No damage, no attack roll. Every hero within 2 squares makes a WIS save against 10 + its attack bonus, or is frightened of it until the end of their next turn. A hero who already saved against a Cursed Wail this fight has advantage. Can't be dodged or parried."
    }
  ],
  "Niflheim: Necrolyte": [
    {
      "name": "Grave Bolt",
      "dice": "1d10",
      "range": 6,
      "target": "s",
      "text": "Its light attack, a spell: attack roll vs one hero up to 6 squares away. A screaming skull of green ghostfire. Can't be parried (a spell): dodge only."
    },
    {
      "name": "Raise the Fallen",
      "dice": "0",
      "range": 4,
      "target": "s",
      "text": "No damage. One destroyed undead within 4 squares (not a mini-boss) stands back up at half its max HP, on its square. Each body can only be raised once. If no body is in reach, it uses Grave Bolt instead. The reason to kill the Necrolyte first."
    },
    {
      "name": "Rot Ward",
      "dice": "0",
      "range": 4,
      "target": "s",
      "text": "No damage. One undead within 4 squares (or itself) gains 30 temporary HP, lost first. They don't stack: a second Rot Ward on the same target only tops it back up to 30."
    }
  ],
  "Niflheim: Revenant Hound": [
    {
      "name": "Rending Bite",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero, with advantage against a prone hero. Can be parried."
    },
    {
      "name": "Spine Burst",
      "dice": "1d6",
      "range": 1,
      "target": "a",
      "text": "No attack roll: it shakes its bone spines out in every direction. Every hero next to it makes a DEX save against 10 + its attack bonus for half. Dodge only."
    },
    {
      "name": "Pack Leap",
      "dice": "1d8",
      "range": 4,
      "target": "s",
      "text": "It leaps up to 4 squares (this movement never gives free attacks) and bites one hero it lands next to: attack roll, with advantage if another Revenant Hound is already next to that hero. Can be parried."
    }
  ],
  "Niflheim: Morwen, the Shadow of Calden": [
    {
      "name": "Crescent Reap",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Her light attack: attack roll vs one hero up to 2 squares away with a crescent sickle. Can be parried."
    },
    {
      "name": "Twin Moons",
      "dice": "2d6",
      "range": 1,
      "target": "s",
      "text": "Her heavy attack: two sickle cuts at one adjacent hero, each with its own attack roll and damage. A parry still takes half."
    },
    {
      "name": "Shadowstep",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "No damage. She vanishes and reappears on a free square next to any hero within 8 squares who isn't in bright light (a lit torch or a fire within 2 squares of them counts as bright light). Her next attack has advantage. If every hero is in bright light, she uses Crescent Reap instead."
    },
    {
      "name": "Harvest Hook",
      "dice": "1d8",
      "range": 3,
      "target": "s",
      "text": "Attack roll vs one hero up to 3 squares away. On a hit: damage, and a STR save against 10 + her attack bonus or pulled to a free square next to her. Can be parried (beaten parry: no damage, no pull)."
    },
    {
      "name": "Eclipse Veil",
      "dice": "0",
      "range": 5,
      "target": "a",
      "text": "No damage. A 3x3 zone of darkness up to 5 squares away for 2 rounds (mark it as a Void danger zone). Heroes inside are blinded (disadvantage on attacks, attacks against them have advantage); she sees through it. A lit torch carried in, or fire cast into it (an action), ends it."
    },
    {
      "name": "Mark of the Shadow",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "No damage. She marks one hero she can see. Until that hero drops to 0 HP or lands a critical hit on her, every single-target move she rolls goes after them. Using it again moves the mark."
    },
    {
      "name": "The Shadow of Calden",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss of Calden's Keep, for a level 2-3 party: HP 900, AC 16, size 1x1, speed 7. Roll a d6 (1-6 in this order). She commands the Knights of the Gravid Moon and stalks the party. FIRST MEETING (an ambush anywhere in the Keep): when she drops to 450 HP she vanishes into the shadows and the fight ends; keep her sheet as it is. SECOND MEETING (the Inner Court, two Revenant Hounds at her side): she comes back with the HP she had left and fights to the end."
    }
  ],
  "Niflheim: Knight of the Gravid Moon": [
    {
      "name": "Broken Oath",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "His light attack: attack roll vs one hero up to 2 squares away, a chop of the cracked greatsword. Can be parried."
    },
    {
      "name": "Moonlit Cleave",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "His heavy attack: a sweeping arc through every hero in front of him within 2 squares, one attack roll per hero. A parry still takes half."
    },
    {
      "name": "Crescent Pounce",
      "dice": "2d6",
      "range": 6,
      "target": "s",
      "text": "He leaps up to 6 squares (this movement never gives free attacks) and slams one hero he lands next to: attack roll. On a hit: damage and a STR save against 10 + his attack bonus or knocked prone. Dodge only (too heavy to parry)."
    },
    {
      "name": "Howl of the Gravid Moon",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. A Revenant Hound bursts in from the dark on a free square within 6 squares of him, and every undead within 6 squares heals 30 HP. Never two turns in a row: roll again."
    },
    {
      "name": "Savage Maul",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "Claws and fangs vs one adjacent prone hero: attack roll with advantage. Can't be parried. If no adjacent hero is prone, he uses Broken Oath instead."
    },
    {
      "name": "Under the Gravid Moon",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss guarding the gate of Calden's Inner Court, for a level 2-3 party: HP 1,000, AC 17, size 3x3, speed 6 (can't be pushed, pulled or knocked prone). Roll a d6: 1 Broken Oath, 2 Moonlit Cleave, 3 Crescent Pounce, 4 Howl of the Gravid Moon, 5 Savage Maul, 6 Broken Oath. At 500 HP his armour cracks and he goes feral: from then on he rolls twice each turn, but his AC drops to 15."
    }
  ],
  "Niflheim: Lullaby Gent (nightmare)": [
    {
      "name": "Sandman's Toss",
      "dice": "1d8",
      "range": 4,
      "target": "s",
      "text": "His light attack: he flings golden dream-sand at one hero up to 4 squares away. Attack roll; dodge only. On a critical hit the target also gains +1 Slumber."
    },
    {
      "name": "Gent's Lullaby",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage, no attack roll. Every hero within 4 squares makes a WIS save against 10 + his attack bonus or gains +1 Slumber. You hear the music box before you see him: describe it a round before he shows up. A hero holding a lit torch has advantage. Can't be dodged or parried."
    },
    {
      "name": "Bow and Vanish",
      "dice": "0",
      "range": 4,
      "target": "s",
      "text": "No damage. He tips his cap and teleports to a free square up to 4 squares away (never gives free attacks). Use it when a hero gets next to him."
    }
  ],
  "Niflheim: Priest of Slumber (nightmare)": [
    {
      "name": "Dream Lash",
      "dice": "1d8",
      "range": 2,
      "target": "s",
      "text": "Her light attack: the crescent hook on its chain lashes one hero up to 2 squares away. Attack roll. Can be parried."
    },
    {
      "name": "Sleep Sermon",
      "dice": "0",
      "range": 5,
      "target": "s",
      "text": "No damage, no attack roll. One hero within 5 squares makes a WIS save against 10 + her attack bonus or gains +1 Slumber. Can't be dodged or parried (it's a prayer)."
    },
    {
      "name": "Bless the Sleepers",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage. Every nightmare within 4 squares (herself included) gets +1 to attack until the start of her next turn. Never twice in a row: roll again."
    }
  ],
  "Niflheim: Flickering Knight (nightmare)": [
    {
      "name": "Candle Blade",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "His light attack: a flaming sword slash vs one adjacent hero, fire damage. Attack roll. Can be parried."
    },
    {
      "name": "Wax Burst",
      "dice": "1d8",
      "range": 1,
      "target": "a",
      "text": "No attack roll: scalding wax sprays every hero next to him, fire damage. DEX save against 10 + his attack bonus for half. Dodge only. It also burns away Desidia's Velvet Smoke on the squares around him."
    },
    {
      "name": "Last Light",
      "dice": "0",
      "range": 2,
      "target": "a",
      "text": "Passive: when he dies, his candles flare. Every hero within 2 squares loses all Slumber, and any who were asleep wake up. Teaches the players that light beats sleep. If rolled, he uses Candle Blade instead."
    }
  ],
  "Niflheim: Horror Summoner (nightmare)": [
    {
      "name": "Horror's Claws",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: the bound wraith's bloody hands claw one hero up to 2 squares away. Attack roll. Can be parried."
    },
    {
      "name": "Dread Command",
      "dice": "0",
      "range": 4,
      "target": "s",
      "text": "No damage. One hero within 4 squares makes a WIS save against 10 + its attack bonus or is frightened of the Summoner until the end of their next turn (disadvantage on attacks against it, can't move closer). Can't be dodged or parried."
    },
    {
      "name": "Shielded by the Horror",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "Passive, once per round: the wraith takes half of one hit meant for the summoner (halve that damage). Area attacks ignore it. When the Summoner dies, its wraith breaks free: put a Shackled Horror at 150 HP (half) on its square. If rolled, it uses Horror's Claws instead."
    }
  ],
  "Niflheim: Shackled Horror (nightmare)": [
    {
      "name": "Chain Swing",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: a chain lashes one hero up to 2 squares away. Attack roll. On a hit, damage and the hero is pulled 1 square closer (no save). Can be parried (beaten parry: no damage, no pull)."
    },
    {
      "name": "Shackle Grab",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero with its yoked hands. On a hit: damage and the hero is restrained until they break free (STR check against 10 + its attack bonus, as an action). It can hold one hero at a time. Can be parried."
    },
    {
      "name": "Rampage",
      "dice": "1d8",
      "range": 1,
      "target": "a",
      "text": "No attack roll: robes, chains and ooze lash every hero next to it. DEX save against 10 + its attack bonus for half. Dodge only. A hero it is holding gets no save."
    }
  ],
  "Niflheim: Sleeping Deceit (nightmare)": [
    {
      "name": "The Rescue",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "Her trap, before any fight. She waits as a captive princess. The first hero who comes next to her to free or help her triggers it: she reveals the maw in her back and makes a free Back Maw at that hero with advantage, before initiative. If rolled in a fight, she uses Back Maw instead."
    },
    {
      "name": "Back Maw",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Her light attack: the maw in her back bites one adjacent hero. Attack roll. She heals half the damage dealt. Can be parried."
    },
    {
      "name": "Unmasked Shriek",
      "dice": "0",
      "range": 3,
      "target": "a",
      "text": "No damage, no attack roll. Every hero within 3 squares makes a WIS save against 10 + her attack bonus or can't take reactions (Dodge Roll, Parry, free attacks) until the end of their next turn. Can't be dodged or parried."
    }
  ],
  "Niflheim: Timekeeper Hag (nightmare elite)": [
    {
      "name": "Ticking Tendrils",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Her light attack: the tendrils under her clock face lash one hero up to 2 squares away. Attack roll. Can be parried."
    },
    {
      "name": "Rewind",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. One hero within 6 squares makes a WIS save against 10 + her attack bonus or is sent back to the square where they started their last turn (no free attacks on the way). Can't be dodged or parried."
    },
    {
      "name": "Frozen Moment",
      "dice": "0",
      "range": 5,
      "target": "s",
      "text": "No damage. She raises the hourglass: one hero within 5 squares makes a WIS save against 10 + her attack bonus or can't move on their next turn (they can still act, dodge and parry). Never twice in a row: roll again."
    },
    {
      "name": "Borrowed Time",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of the frozen forest, for a level 2-3 party: HP 450, AC 14, speed 5, floats. Roll a d4: 1-2 Ticking Tendrils, 3 Rewind, 4 Frozen Moment. Once per fight, when she would drop to 0 HP, every watch on her back turns backward and she is at 100 HP instead."
    }
  ],
  "Niflheim: Bogeyman (horror)": [
    {
      "name": "Bogey Claws",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "His light attack: a claw rake vs one adjacent hero. Attack roll. Can be parried."
    },
    {
      "name": "From the Shadows",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "His heavy attack: a pounce at one hero up to 2 squares away. Attack roll, with advantage if that hero isn't within 2 squares of a lit torch or a fire. A parry still takes half."
    },
    {
      "name": "Grasping Tongues",
      "dice": "1d8",
      "range": 3,
      "target": "s",
      "text": "The tongues shoot from his maw at one hero up to 3 squares away. Attack roll. On a hit: damage, pulled to a free square next to him and restrained until they break free (STR check against 10 + his attack bonus, as an action). Dodge only."
    },
    {
      "name": "Midnight Crunch",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "A bite vs one adjacent restrained hero: attack roll with advantage. Can't be parried. If no hero is restrained, he uses Bogey Claws instead."
    },
    {
      "name": "Into the Dark",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "No damage. He sinks into a shadow and rises from another one up to 8 squares away (never gives free attacks), ending next to a hero if he can. He can't end in bright light."
    },
    {
      "name": "Night Fright",
      "dice": "0",
      "range": 3,
      "target": "a",
      "text": "No damage, no attack roll. Every hero within 3 squares makes a WIS save against 10 + his attack bonus or is frightened of him until the end of their next turn and gains +1 Slumber. Can't be dodged or parried."
    },
    {
      "name": "Under the Bed",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. One of Desidia's three horrors (only in her phase 2), for a level 3 party: HP 650, AC 15, size 2x2, speed 7. Roll a d6 (1-6 in this order). He never stands in bright light: a hero who holds a lit torch next to him at the end of their turn forces him to use Into the Dark on his next turn instead of rolling."
    }
  ],
  "Niflheim: Dream Eater (horror)": [
    {
      "name": "Dream Rake",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: a claw rake vs one adjacent hero. Attack roll. Can be parried."
    },
    {
      "name": "Devour Dream",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "A skull bite vs one adjacent hero. Attack roll. It heals half the damage dealt, or all of it against a sleeping hero (who still wakes from the damage). Can be parried by an awake hero."
    },
    {
      "name": "Pull Under",
      "dice": "0",
      "range": 3,
      "target": "s",
      "text": "No damage. Its tendrils wrap one hero up to 3 squares away: WIS save against 10 + its attack bonus, fail = +2 Slumber, success = +1 Slumber. Can't be dodged or parried."
    },
    {
      "name": "Ravenous Hunger",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "It rushes to the hero with the most Slumber within 8 squares (never gives free attacks) and uses Devour Dream on them with advantage. If no hero has Slumber, it uses Pull Under instead."
    },
    {
      "name": "Mist Form",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "No damage. Until the start of its next turn it takes half damage from weapons (spells and fire hit it fully) and can drift through creatures."
    },
    {
      "name": "Broken Shackles",
      "dice": "1d10",
      "range": 2,
      "target": "a",
      "text": "No attack roll: its wrist chains whip around it, hitting every hero within 2 squares. DEX save against 10 + its attack bonus for half. Dodge only."
    },
    {
      "name": "Eater of Dreams",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. One of Desidia's three horrors (only in her phase 2), for a level 3 party: HP 700, AC 14, size 2x2, speed 6, flies. Roll a d6 (1-6 in this order). It always knows where every sleeping hero is and goes for the nearest one first. Keep your friends awake."
    }
  ],
  "Niflheim: Nightmare Aberration (horror)": [
    {
      "name": "Flailing Limbs",
      "dice": "1d8",
      "range": 2,
      "target": "a",
      "text": "Its many arms lash out: one attack roll vs every hero within 2 squares. Each can be parried on its own."
    },
    {
      "name": "Gaping Maw",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "The vertical mouth bites one adjacent hero. Attack roll. On a hit: damage, and the hero is grabbed (restrained until they break free with a STR check against 10 + its attack bonus, as an action). A parry still takes half."
    },
    {
      "name": "Mind Scream",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage, no attack roll. The head on top shrieks: every hero within 4 squares makes a WIS save against 10 + its attack bonus or loses their next action (they keep the other one and their movement). Can't be dodged or parried."
    },
    {
      "name": "Coil Crush",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero. On a hit: it wraps around them, restrained, and they take the damage again at the start of each of their turns until they break free (STR check against 10 + its attack bonus, as an action). Dodge only."
    },
    {
      "name": "Bone Spike Volley",
      "dice": "1d8",
      "range": 5,
      "target": "s",
      "text": "It shoots bone spikes at up to 3 heroes within 5 squares: one attack roll each. Dodge only."
    },
    {
      "name": "Many-Legged Skitter",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "It scuttles up to 8 squares along walls or the ceiling (never gives free attacks), then uses Flailing Limbs where it lands."
    },
    {
      "name": "Wrong in Every Way",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. The biggest of Desidia's three horrors (only in her phase 2), for a level 3 party: HP 850, AC 14, size 3x3, speed 6, climbs (can't be pushed, pulled or knocked prone). Roll a d6 (1-6 in this order). It has 3 red eye clusters that can be targeted (AC 13, 80 HP each, damage to them doesn't hurt it). While any remain it can't be surprised or flanked. Each cluster destroyed: -1 to its attacks. All three gone: it is blinded (disadvantage on attacks)."
    }
  ],
  "Niflheim: Insomnia Beast (guardian)": [
    {
      "name": "Serpent Blade",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "Its light attack: a wavy-sword slash vs one hero up to 2 squares away. Attack roll. Can be parried."
    },
    {
      "name": "Sleepless Fury",
      "dice": "2d6",
      "range": 2,
      "target": "s",
      "text": "Its heavy attack: two sword swings at one hero up to 2 squares away, each with its own attack roll and damage. A parry still takes half."
    },
    {
      "name": "Thrash",
      "dice": "1d10",
      "range": 1,
      "target": "a",
      "text": "No attack roll: limbs and spines lash every hero next to it. STR save against 10 + its attack bonus: fail = damage and knocked prone, success = half and stays standing. Dodge only."
    },
    {
      "name": "Bloodshot Roar",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage. Every hero within 4 squares makes a WIS save against 10 + its attack bonus or is frightened of it until the end of their next turn. It's so loud that every hero within 4 squares (asleep or not) also loses all Slumber and wakes up. Can't be dodged or parried."
    },
    {
      "name": "Tendril Beard",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero. On a hit: restrained, and they take the damage again at the start of each of their turns until they break free (STR check against 10 + its attack bonus, as an action). Can be parried."
    },
    {
      "name": "The Sleepless Guardian",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Desidia's guardian, before her sealed door, for a level 3 party: HP 1,100, AC 14, size 3x3, speed 6 (can't be pushed, pulled or knocked prone). Roll a d6: 1 Serpent Blade, 2 Sleepless Fury, 3 Thrash, 4 Bloodshot Roar, 5 Tendril Beard, 6 Serpent Blade. It starts ASLEEP and doesn't act. It wakes when it takes damage, at a loud noise, or when a hero within 6 squares fails a stealth check (DEX, 13). On waking: an immediate free turn, then +2 to attack for 2 rounds. Sneaking past it all the way to Desidia's door is possible."
    }
  ],
  "Niflheim: The Exiled Castellan (forest twin)": [
    {
      "name": "Rusted Cleave",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "His light attack: attack roll vs one hero next to him, a heavy chop of the rusted sword. Can be parried. On a miss: nothing."
    },
    {
      "name": "Gatebreaker Charge",
      "dice": "2d6",
      "range": 4,
      "target": "s",
      "text": "He lowers his shoulder and charges up to 4 squares in a straight line (this movement never gives free attacks) into the first hero in his path: attack roll. On a hit: damage, and a STR save against 10 + his attack bonus or knocked prone. Dodge only (too heavy to parry). On a miss: he stops where the hero stood next to him, off balance: the next attack against him has advantage."
    },
    {
      "name": "Iron Grasp",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one hero next to him: a huge hand closes on them. On a hit: damage and the hero is grappled (to break free on their turn: an action and a STR or DEX check against 10 + his attack bonus). At the start of his next turn, if he still holds them, he slams them into the ground: 1d6 more and prone, then lets go. Can be parried (beaten parry: no damage, no grab). An ally who hits him while he holds someone makes him let go on a hit of 60 or more."
    },
    {
      "name": "The Exiled Castellan",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of Calden's forest, for a level 1-2 party: HP 450, AC 14, size 2x2, speed 7. Roll a d4: 1 Rusted Cleave, 2 Gatebreaker Charge, 3 Iron Grasp, 4 Rusted Cleave. TWINS: he and the Castellan of the Shattered Gate were sworn together to hold Calden's outer gate. When the gate shattered he ran; his brother stayed. Starved and half-mad, he roams the forest and hunts whatever comes out of the Keep. He fights to the death and stays dead (no return after an altar rest). On his body: the broken half of a gate sigil (the other half hangs on his brother's chest). Note who lands the killing blow: his brother will know."
    }
  ],
  "Niflheim: Castellan of the Shattered Gate (mini-boss)": [
    {
      "name": "Rusted Cleave",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "His light attack: attack roll vs one hero next to him, a heavy chop of the rusted sword. Can be parried. On a miss: nothing."
    },
    {
      "name": "Shatter the Gate",
      "dice": "2d8",
      "range": 1,
      "target": "a",
      "text": "His heavy attack: a full sweep of the sword through every hero next to him, one attack roll per hero. A parry still takes half. On a miss: nothing, but he can't use Shatter the Gate again next turn (roll again)."
    },
    {
      "name": "Gatebreaker Charge",
      "dice": "2d8",
      "range": 5,
      "target": "s",
      "text": "He lowers his shoulder and charges up to 5 squares in a straight line (this movement never gives free attacks) into the first hero in his path: attack roll. On a hit: damage, and a STR save against 10 + his attack bonus or knocked prone and pushed 1 square. Dodge only (too heavy to parry). On a miss: he stops where the hero stood next to him, off balance: the next attack against him has advantage."
    },
    {
      "name": "Hold the Gate",
      "dice": "0",
      "range": 1,
      "target": "a",
      "text": "No damage. He plants his feet and raises the sword across the gap: until his next turn he has +2 AC, and any hero who moves into a square next to him, or moves away from one, takes a free Rusted Cleave (attack roll, can be parried). Never twice in a row: roll again."
    },
    {
      "name": "Iron Grasp",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one hero next to him: a huge hand closes on them. On a hit: damage and the hero is grappled (to break free on their turn: an action and a STR or DEX check against 10 + his attack bonus). At the start of his next turn, if he still holds them, he slams them into the gate stones: 2d6 more and prone, then lets go. Can be parried (beaten parry: no damage, no grab). An ally who hits him while he holds someone makes him let go on a hit of 80 or more."
    },
    {
      "name": "Castellan of the Shattered Gate",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss holding Calden's shattered outer gate, for a level 2-3 party: HP 900, AC 16, size 2x2, speed 6 (can't be pushed). Roll a d6: 1 Rusted Cleave, 2 Shatter the Gate, 3 Gatebreaker Charge, 4 Hold the Gate, 5 Iron Grasp, 6 Rusted Cleave. TWINS: he and the Exiled Castellan were sworn together to hold this gate. When it shattered his brother ran; he stayed, and still guards a gate that no longer exists. BROTHER'S BLOOD: if the party killed his twin in the forest, he smells his brother's blood on them: his single-target moves always go after the hero who landed the killing blow while that hero is within reach. LAST WATCH: at 450 HP he tears off his chainmail mantle: from then on speed 8 and +1d6 on every hit, but AC 14. On his chest: the other half of the gate sigil."
    }
  ],
  "Svartalfheim: All-seeing Ooze (elite)": [
    {
      "name": "Lashing Tendril",
      "dice": "1d8",
      "range": 2,
      "target": "s",
      "text": "Its light attack: attack roll vs one hero up to 2 squares away with a slick, bulb-tipped tendril. Can be parried. On a miss: nothing."
    },
    {
      "name": "Gaze of Ifstrid",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "No damage. Its blank orb fixes on one hero it can see within 8 squares: WIS save against 10 + its attack bonus or Seen until the end of the Ooze's next turn. Every enemy attacking a Seen hero has advantage. Can't be dodged or parried; breaking line of sight (a wall, a pillar, a thick web) ends it. On a success: nothing."
    },
    {
      "name": "Drowning Embrace",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero. Dodge only. On a hit: damage, and the hero is pulled inside its body, restrained, and takes 1d6 (x10) at the start of each of their turns. They get out with a STR check against 10 + its attack bonus (an action), or when an ally hits the Ooze for 60 or more in one blow and it spits them out next to it. It holds one hero at a time: if it already holds one, it uses Lashing Tendril instead. On a miss: nothing."
    },
    {
      "name": "Nothing Hides",
      "dice": "0",
      "range": 8,
      "target": "a",
      "text": "Passive, no action (if rolled, it uses Lashing Tendril instead). While it lives, no hero within 8 squares can be hidden or invisible, and enemies within 8 squares can't be surprised. Darkness doesn't block its sight: it has no eyes to blind. Kill it first if the party wants to sneak. GM applies it."
    },
    {
      "name": "Eye of Ifstrid",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of Arachne's caves, her living eye where her webs can't hear, for a level 3-4 party: HP 450, AC 13, size 1x1, speed 4 (squeezes through cracks one square wide). Roll a d4: 1-2 Lashing Tendril, 3 Gaze of Ifstrid, 4 Drowning Embrace. When it dies, heroes can hide again at once."
    }
  ],
  "Svartalfheim: Mapinguari Demon": [
    {
      "name": "Stone Hammer",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: attack roll vs one hero up to 2 squares away with the crude stone hammer. Can be parried. On a miss: nothing. Roll a d4 for its turn: 1-2 Stone Hammer, 3 Gut Tendrils, 4 Gut Maw."
    },
    {
      "name": "Gut Tendrils",
      "dice": "1d6",
      "range": 2,
      "target": "s",
      "text": "The tentacles around its belly maw lash at one hero up to 2 squares away: attack roll. Dodge only. On a hit: damage, pulled to a free square next to it and grappled until they break free (STR check against 10 + its attack bonus, as an action). It holds one hero at a time: if it already holds one, it uses Stone Hammer instead. On a miss: nothing."
    },
    {
      "name": "Gut Maw",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "The belly maw bites the hero it holds: attack roll with advantage. Can't be parried. If no hero is grappled, it uses Stone Hammer instead. Free your friend before its next turn."
    }
  ],
  "Svartalfheim: Arachnid Priestess": [
    {
      "name": "Spider Glaive",
      "dice": "1d8",
      "range": 2,
      "target": "s",
      "text": "Her light attack: attack roll vs one hero up to 2 squares away with her bone-bladed glaive. Can be parried. On a miss: nothing. Roll a d4 for her turn: 1 Spider Glaive, 2-3 Pale Venom, 4 Spiderling Tide."
    },
    {
      "name": "Pale Venom",
      "dice": "1d6",
      "range": 6,
      "target": "s",
      "text": "A spell: attack roll vs one hero up to 6 squares away. Dodge only (can't be parried). On a hit: damage, and a CON save against 10 + her attack bonus or slowed (half movement) until the end of their next turn. If the hero was already slowed, a failed save paralyses them instead until the end of their next turn (no actions; attacks against them have advantage). On a miss: nothing."
    },
    {
      "name": "Spiderling Tide",
      "dice": "1d4",
      "range": 5,
      "target": "a",
      "text": "The little spiders at her feet pour into a 2x2 zone up to 5 squares away for 2 rounds (mark it as a Poison danger zone). A hero who starts their turn inside makes a DEX save against 10 + her attack bonus or takes the damage and is slowed until the end of their next turn. Dodge only. A torch or fire put into the zone (an action) burns them away. Only one tide at a time: a new one replaces the old."
    }
  ],
  "Svartalfheim: Arachne's Sentinel (elite)": [
    {
      "name": "Four-Claw Rake",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero, all four claws at once. Can be parried, but a parry still takes half (too many claws to stop). On a miss: nothing."
    },
    {
      "name": "Sentinel Fang",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero. Can be parried (beaten parry: no damage, no venom). On a hit: damage, and a CON save against 10 + its attack bonus or slowed (half movement) until the end of their next turn. If the hero was already slowed, a failed save paralyses them instead until the end of their next turn (no actions; attacks against them have advantage). On a miss: nothing."
    },
    {
      "name": "Stalactite Pounce",
      "dice": "2d6",
      "range": 6,
      "target": "s",
      "text": "Only from a wall or the ceiling: it drops onto one hero up to 6 squares away (this movement never gives free attacks). Attack roll. Dodge only. On a hit: damage, and a STR save against 10 + its attack bonus or knocked prone. On a miss: it lands next to them anyway. If it's on the floor when this is rolled, it climbs up a wall or onto the ceiling instead (no free attacks): that's the warning that it drops next turn."
    },
    {
      "name": "The Webs Listen",
      "dice": "0",
      "range": 12,
      "target": "a",
      "text": "Passive, no action (if rolled, it uses Four-Claw Rake instead). A hero who steps onto a web square alerts every Sentinel within 12 squares: they wake, move toward the sound and can't be surprised. Burning a web square first (a torch, as an action) lets the party cross it unheard. GM applies it."
    },
    {
      "name": "Arachne's Sentinel",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite guarding Arachne's web paths, for a level 3-4 party: HP 450, AC 14, size 2x2, speed 7, climbs walls and ceilings at full speed. Roll a d4: 1 Four-Claw Rake, 2 Sentinel Fang, 3 Stalactite Pounce, 4 Four-Claw Rake. It waits on a ceiling or a rock spire above a web path; it starts the fight up high if the party didn't alert it."
    }
  ],
  "Svartalfheim: Spiderwere": [
    {
      "name": "Hooked Claws",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero. Can be parried. On a miss: nothing. It climbs walls at full speed. Roll a d4 for its turn: 1-2 Hooked Claws, 3 Silk Lasso, 4 Turning Bite."
    },
    {
      "name": "Silk Lasso",
      "dice": "0",
      "range": 5,
      "target": "s",
      "text": "No damage. It flings a silk line at one hero up to 5 squares away: DEX save against 10 + its attack bonus or restrained. Dodge only. At the start of its next turn it reels them up to 3 squares toward it (no free attacks against them). They tear free with a STR check against 10 + its attack bonus (an action); an adjacent ally can cut the line (an action); fire burns it away at once. On a success: nothing."
    },
    {
      "name": "Turning Bite",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero, with advantage if they're restrained. Can be parried, unless the hero is restrained (beaten parry: no damage, no venom). On a hit: damage, and a CON save against 10 + its attack bonus or slowed (half movement) until the end of their next turn. If the hero was already slowed, a failed save paralyses them instead until the end of their next turn (no actions; attacks against them have advantage). On a miss: nothing."
    }
  ],
  "Svartalfheim: Cursed Drider (elite)": [
    {
      "name": "Twin Axe Chop",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero, both axes at once. Can be parried. On a miss: nothing."
    },
    {
      "name": "Whirling Axes",
      "dice": "2d8",
      "range": 1,
      "target": "a",
      "text": "Its heavy attack: it spins on its spider legs, axes out, and hits every adjacent hero, one attack roll per hero. A parry still takes half. On a miss: nothing for that hero."
    },
    {
      "name": "Pinning Legs",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "The spider legs stab down at one adjacent hero: attack roll. Dodge only (too many legs to parry). On a hit: damage, and a STR save against 10 + its attack bonus or pinned (prone and restrained) until the start of its next turn. On a miss: nothing."
    },
    {
      "name": "Debt of Silk",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of Arachne's caves, a dwarf who broke a bargain with her and paid with his body, for a level 3-4 party: HP 480, AC 15, size 2x2, speed 7, climbs walls. Roll a d4: 1 Twin Axe Chop, 2 Whirling Axes, 3 Pinning Legs, 4 Twin Axe Chop with advantage against a pinned hero. No venom: steel and legs. When it dies, the dwarf comes back for a moment and whispers one secret he once sold Arachne (a lore drop of your choice)."
    }
  ],
  "Svartalfheim: Arachnophobic Horror (mini-boss)": [
    {
      "name": "Scythe Leg",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: attack roll vs one hero up to 2 squares away with a bone scythe leg. Can be parried. On a miss: nothing."
    },
    {
      "name": "Leg Storm",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "Its heavy attack, no attack roll: every leg lashes out at once. Every hero within 2 squares makes a DEX save against 10 + its attack bonus: full damage on a fail, half on a success. Dodge only."
    },
    {
      "name": "Impale and Lift",
      "dice": "2d6",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away. Dodge only. On a hit: damage, and the hero is skewered and lifted into the air, restrained. At the start of its next turn it slams them down: 1d8 (x10) more damage, and they land prone 2 squares away (your pick). They get free early with a STR check against 10 + its attack bonus (an action), or when an ally hits it for 60 or more in one blow. On a miss: nothing. Never two turns in a row: roll again."
    },
    {
      "name": "Skittering Dread",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage, no attack roll. Every hero within 4 squares makes a WIS save against 10 + its attack bonus or is frightened until the end of their next turn: they can't move closer to it (they can still attack if already in reach). Can't be dodged or parried. On a success: nothing."
    },
    {
      "name": "Venom Barbs",
      "dice": "1d8",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away with a barbed leg. Can be parried (beaten parry: no damage, no venom). On a hit: damage, and a CON save against 10 + its attack bonus or slowed (half movement) until the end of their next turn. If the hero was already slowed, a failed save paralyses them instead until the end of their next turn (no actions; attacks against them have advantage). On a miss: nothing."
    },
    {
      "name": "Too Many Legs",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss of Arachne's caves, for a level 3-4 party: HP 850, AC 15, size 2x2, speed 8, climbs walls and ceilings, can't be knocked prone. Roll a d6: 1 Scythe Leg, 2 Leg Storm, 3 Impale and Lift, 4 Skittering Dread, 5 Venom Barbs, 6 Scythe Leg. At 425 HP it sheds its broken legs: 2 Leg Swarms scuttle off on free squares next to it (each HP 60, AC 12, size 1x1, speed 6; light attack 1d6 vs an adjacent hero, attack roll, can be parried). They act right after it in initiative."
    }
  ],
  "Svartalfheim: Ghostweb Specter": [
    {
      "name": "Grave Touch",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero. Can't be parried (the hand passes through steel): dodge only. On a hit: damage, and the hero loses 1 stamina. On a miss: nothing. GHOSTLY: light and heavy attacks deal only half damage to it; abilities and fire deal full damage. It floats through webs. When it dies it sighs, finally free. Roll a d4 for its turn: 1-2 Grave Touch, 3 Wail of the Webbed, 4 Phantom Web."
    },
    {
      "name": "Wail of the Webbed",
      "dice": "1d6",
      "range": 3,
      "target": "a",
      "text": "No attack roll: a scream. Every hero within 3 squares makes a WIS save against 10 + its attack bonus. Fail: damage, and frightened until the end of their next turn (can't move closer to it). Success: half damage, not frightened. Can't be dodged or parried."
    },
    {
      "name": "Phantom Web",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. A 2x2 zone of ghost silk up to 6 squares away for 2 rounds (mark it as a Void danger zone). A hero who starts their turn inside makes a DEX save against 10 + its attack bonus or is restrained until the end of that turn. Fire and torches pass through it without burning it: only an ability used on it (an action) clears it. Only one at a time: a new one replaces the old."
    }
  ],
  "Svartalfheim: Arthropod Myrmidon (elite)": [
    {
      "name": "Twin-Blade Slash",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: attack roll vs one hero up to 2 squares away with the double-bladed glaive. Can be parried. On a miss: nothing."
    },
    {
      "name": "Reaping Sweep",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "Its heavy attack: a wide arc in front of it hitting up to 2 heroes within 2 squares, one attack roll per hero. A parry still takes half. On a miss: nothing for that hero."
    },
    {
      "name": "Mandible Bite",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "The helmet's mandible tusks bite one adjacent hero: attack roll. Can be parried (beaten parry: no damage, no venom). On a hit: damage, and a CON save against 10 + its attack bonus or slowed (half movement) until the end of their next turn. If the hero was already slowed, a failed save paralyses them instead until the end of their next turn (no actions; attacks against them have advantage). On a miss: nothing."
    },
    {
      "name": "Leaping Strike",
      "dice": "2d6",
      "range": 5,
      "target": "s",
      "text": "It leaps up to 5 squares (this movement never gives free attacks) and brings the glaive down on one hero it lands next to: attack roll. Dodge only. On a hit: damage, and a STR save against 10 + its attack bonus or knocked prone. On a miss: it lands next to them anyway."
    },
    {
      "name": "Myrmidon's Discipline",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of Arachne's caves, a disciplined arthropod warrior, for a level 3-4 party: HP 450, AC 16, size 1x1, speed 7. Roll a d4: 1 Twin-Blade Slash, 2 Reaping Sweep, 3 Mandible Bite, 4 Leaping Strike. COUNTER-STANCE: once per round, when a hero's melee attack misses it, it answers at once with a free Twin-Blade Slash against that hero (normal attack roll, can be parried)."
    }
  ],
  "Svartalfheim: Dark Elf Arachneborn (elite)": [
    {
      "name": "Web Spear",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Her light attack: attack roll vs one hero up to 2 squares away. Can be parried. On a miss: nothing."
    },
    {
      "name": "Pincer Strike",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Her heavy attack, only vs a hero who is next to another Arachneborn: attack roll with advantage. A parry still takes half. On a miss: nothing. If no hero is flanked, she moves to flank one (normal movement) and uses Web Spear instead."
    },
    {
      "name": "Scything Legs",
      "dice": "1d8",
      "range": 1,
      "target": "a",
      "text": "No attack roll: her bladed spider legs sweep up to 2 adjacent heroes. Each makes a DEX save against 10 + her attack bonus: full damage on a fail, half on a success. Dodge only."
    },
    {
      "name": "Herding Bash",
      "dice": "1d6",
      "range": 1,
      "target": "s",
      "text": "Shield bash: attack roll vs one adjacent hero. Can be parried (beaten parry: no damage, no push). On a hit: damage, and the hero is pushed 2 squares toward another Arachneborn (no save), setting up the next Pincer Strike. If a wall or creature blocks the push, they fall prone instead. On a miss: nothing."
    },
    {
      "name": "Sightless Sisters",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite squad of Arachne's caves, drow who traded their eyes to her for the webs' hearing; always 2 or 3 together, for a level 3-4 party: HP 400 each, AC 16, size 2x2, speed 7, climb walls. Roll a d4 for each: 1 Web Spear, 2 Pincer Strike, 3 Scything Legs, 4 Herding Bash. BLIND: darkness, blinding and invisibility don't affect them (not even the Drow Queen's darkness). STILLNESS: they hear movement, not stillness: attacks against a hero who didn't move on their last turn have disadvantage."
    }
  ],
  "Svartalfheim: The Fleshsmith's Daughter (mini-boss)": [
    {
      "name": "Spear Lunge",
      "dice": "1d10",
      "range": 3,
      "target": "s",
      "text": "Her light attack: attack roll vs one hero up to 3 squares away with the long spear. Can be parried. On a miss: nothing."
    },
    {
      "name": "Many Arms",
      "dice": "1d8",
      "range": 1,
      "target": "a",
      "text": "Her heavy attack: spear, sword and sickle at once. Three attack rolls (1d8 each), split as you like between adjacent heroes. Each can be parried on its own. On a miss: nothing for that strike."
    },
    {
      "name": "Twin Shield Guard",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "No damage. She raises both shields: +3 AC until the start of her next turn, and ranged attacks against her have disadvantage. Never two turns in a row: roll again. After her seams burst (475 HP) she uses Many Arms instead."
    },
    {
      "name": "Flesh Mending",
      "dice": "0",
      "range": 2,
      "target": "s",
      "text": "No damage. She tears flesh from a corpse within 2 squares (any creature, her own minions too) and stitches it into herself: she regains 2d8 x10 HP. Each body can only be used once. If no corpse is in reach, she uses Many Arms instead. Killing her minions near her feeds her."
    },
    {
      "name": "Bile Burst",
      "dice": "2d6",
      "range": 3,
      "target": "a",
      "text": "No attack roll: her torn seams spray old blood in a 3-square cone. Every hero in it makes a DEX save against 10 + her attack bonus: fail, full damage and disadvantage on their next attack; success, half damage. Dodge only."
    },
    {
      "name": "Scream of the Remade",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage, no attack roll. Every hero within 6 squares makes a WIS save against 10 + her attack bonus or is frightened until the end of their next turn (can't move closer to her). Every Remade creature within 6 squares has advantage on its next attack. Can't be dodged or parried."
    },
    {
      "name": "Her Father's Masterpiece",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss guarding the Fleshsmith's workshop (before the Remade Triumvirate), for a level 3-4 party: HP 950, AC 16, size 3x3, speed 6, can't be knocked prone. His first work: sewn onto a spider's body to save her life, screaming ever since. Roll a d6: 1 Spear Lunge, 2 Many Arms, 3 Twin Shield Guard, 4 Flesh Mending, 5 Bile Burst, 6 Scream of the Remade. At 475 HP her seams burst: she drops both shields, her AC drops to 14 and she rolls twice each turn."
    }
  ],
  "Svartalfheim: Cloaker (elite)": [
    {
      "name": "Tail Hook",
      "dice": "1d8",
      "range": 2,
      "target": "s",
      "text": "Its light attack: attack roll vs one hero up to 2 squares away with its hooked tail. Can be parried. On a miss: nothing."
    },
    {
      "name": "Living Shroud",
      "dice": "1d6",
      "range": 1,
      "target": "s",
      "text": "It wraps itself over one adjacent hero's head and body: attack roll. Dodge only. On a hit: damage, and the hero is blinded and can't move; they take 1d6 (x10) at the start of each of their turns. While it holds them, half of any damage dealt to the Cloaker also hits the wrapped hero. They tear free with a STR check against 10 + its attack bonus (an action). It holds one hero at a time: if it already holds one, it uses Tail Hook instead. On a miss: nothing."
    },
    {
      "name": "Unnerving Moan",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage, no attack roll. Every hero within 6 squares makes a WIS save against 10 + its attack bonus or has disadvantage on attack rolls until the end of their next turn. Can't be dodged or parried. On a success: nothing."
    },
    {
      "name": "Shadow Copies",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "No damage. Two shadow copies of it appear around it. When an attack hits the Cloaker, roll a d6: on 1-2 it hits a copy instead and that copy vanishes. It can't use this again while a copy remains: it uses Tail Hook instead."
    },
    {
      "name": "Cloak in the Dark",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite ambusher of the Drow Queen's caves, for a level 3-4 party: HP 400, AC 14, size 2x2, speed 8, flies. Roll a d4: 1 Tail Hook, 2 Living Shroud, 3 Unnerving Moan, 4 Shadow Copies. AMBUSH: it starts hidden on a wall or the ceiling, looking like a hanging cloak, and gets a free surprise round. HATES LIGHT: it has disadvantage on attacks while within 2 squares of a lit torch or fire."
    }
  ],
  "Svartalfheim: Basilisk (elite)": [
    {
      "name": "Crushing Jaws",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero. Can be parried. On a miss: nothing."
    },
    {
      "name": "Tongue Lash",
      "dice": "1d8",
      "range": 3,
      "target": "s",
      "text": "Attack roll vs one hero up to 3 squares away. Dodge only. On a hit: damage, and the hero is pulled to a free square next to it. On a miss: nothing."
    },
    {
      "name": "Petrifying Gaze",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage, no attack roll. Every hero within 6 squares who can see it makes a CON save against 10 + its attack bonus. First fail: STIFFENING (slowed, half movement). A second fail while stiffening: turned to STONE for 2 rounds (can't act; an adjacent ally can break the crust early as an action). Stiffening ends after a turn without failing. AVERTING: at the start of their turn a hero may look away: the gaze can't touch them, but they have disadvantage on attacks against it and it has advantage against them until their next turn. Can't be dodged or parried."
    },
    {
      "name": "Spine Volley",
      "dice": "2d6",
      "range": 2,
      "target": "a",
      "text": "No attack roll: it shakes the spikes off its back. Every hero within 2 squares makes a DEX save against 10 + its attack bonus: full damage on a fail, half on a success. Dodge only."
    },
    {
      "name": "Spiked Tail Sweep",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "Its heavy attack: the tail sweeps every hero within 2 squares, one attack roll per hero. A parry still takes half. On a hit: damage, and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing for that hero."
    },
    {
      "name": "Stone Crunch",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "A bite vs one adjacent hero who is stiffening or turned to stone: attack roll with advantage. Can't be parried. If no adjacent hero is stiffening or stone, it uses Crushing Jaws instead."
    },
    {
      "name": "Warden of Stone",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of the Drow Queen's caves, the drow's gate beast; its lair is full of stone statues of past intruders. For a level 3-4 party: HP 500, AC 15, size 2x2, speed 6, can't be pushed or knocked prone. Roll a d6: 1 Crushing Jaws, 2 Tongue Lash, 3 Petrifying Gaze, 4 Spine Volley, 5 Spiked Tail Sweep, 6 Stone Crunch."
    }
  ],
  "Svartalfheim: The Drider Exile (guardian)": [
    {
      "name": "Scimitar Cut",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Her light attack: attack roll vs one adjacent hero. Can be parried. On a miss: nothing."
    },
    {
      "name": "Dual Blades",
      "dice": "1d8",
      "range": 1,
      "target": "a",
      "text": "Her heavy attack: scimitar and dagger, two attack rolls (1d8 each) on one adjacent hero or split between two. Each can be parried on its own. On a miss: nothing for that strike."
    },
    {
      "name": "Poisoned Edge",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero. Can be parried (beaten parry: no damage, no venom). On a hit: damage, and a CON save against 10 + her attack bonus or slowed (half movement) until the end of their next turn. If the hero was already slowed, a failed save paralyses them instead until the end of their next turn (no actions; attacks against them have advantage). On a miss: nothing."
    },
    {
      "name": "Web Net",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. A 2x2 silk net up to 6 squares away: every hero in it makes a DEX save against 10 + her attack bonus or is restrained until they break free (STR check, as an action). Fire burns the net away. Dodge only. On a success: nothing."
    },
    {
      "name": "Exile's Darkness",
      "dice": "0",
      "range": 8,
      "target": "a",
      "text": "No damage. A 3x3 cloud of magical darkness up to 8 squares away for 2 rounds (mark it as a Void danger zone). Heroes inside are blinded; torches and fire don't light it. She sees through it and has advantage on attacks against heroes inside. Only one cloud at a time."
    },
    {
      "name": "Leg Barrage",
      "dice": "2d8",
      "range": 1,
      "target": "a",
      "text": "No attack roll: her spider legs stab everything around her. Every adjacent hero makes a DEX save against 10 + her attack bonus: full damage on a fail, half on a success. Dodge only."
    },
    {
      "name": "The Fallen Favourite",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Guardian on the way to the Drow Queen: once her favourite, turned into a drider for failing her. For a level 3-4 party: HP 1,100, AC 16, size 3x3, speed 8, climbs walls, can't be knocked prone. Roll a d6: 1 Scimitar Cut, 2 Dual Blades, 3 Poisoned Edge, 4 Web Net, 5 Exile's Darkness, 6 Leg Barrage. At 550 HP she screams the Queen's name: from then on she rolls twice each turn. As she dies she curses the Queen (a lore drop of your choice)."
    }
  ],
  "Svartalfheim: Drow Warrior (female)": [
    {
      "name": "Twin Daggers",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Her light attack: attack roll vs one adjacent hero with both daggers. Can be parried. On a miss: nothing. She sees in the dark. Roll a d4 for her turn: 1-2 Twin Daggers, 3 Venom Kiss, 4 Dark Step."
    },
    {
      "name": "Venom Kiss",
      "dice": "1d6",
      "range": 1,
      "target": "s",
      "text": "A poisoned blade: attack roll vs one adjacent hero. Can be parried (beaten parry: no damage, no venom). On a hit: damage, and a CON save against 10 + her attack bonus or slowed (half movement) until the end of their next turn. If the hero was already slowed, a failed save paralyses them instead until the end of their next turn (no actions; attacks against them have advantage). On a miss: nothing."
    },
    {
      "name": "Dark Step",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. She steps into a shadow and comes out next to one hero within 6 squares who isn't in bright light (a lit torch or fire within 2 squares of them counts as bright light). This movement never gives free attacks. Her next attack has advantage. If every hero is in bright light, she uses Twin Daggers instead."
    }
  ],
  "Svartalfheim: Drow Warrior (male)": [
    {
      "name": "Curved Blade",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "His light attack: attack roll vs one adjacent hero with the long curved sword. Can be parried. On a miss: nothing. He sees in the dark. Roll a d4 for his turn: 1-2 Curved Blade, 3 Hamstring Cut, 4 Blade Ward."
    },
    {
      "name": "Hamstring Cut",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero with the curved dagger. Can be parried (beaten parry: no damage, no slow). On a hit: damage, and the hero is slowed (half movement) until the end of their next turn, no save. If they were already slowed, they fall prone instead. On a miss: nothing. Sets up the female warriors' Venom Kiss."
    },
    {
      "name": "Blade Ward",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "No damage. He guards one adjacent drow ally: attacks against that ally have disadvantage until the start of his next turn. If no drow ally is next to him, he uses Curved Blade instead."
    }
  ],
  "Svartalfheim: Drow Priestess (elite)": [
    {
      "name": "Serpent Scourge",
      "dice": "1d8",
      "range": 2,
      "target": "s",
      "text": "Her light attack: attack roll vs one hero up to 2 squares away; the snake heads bite. Can be parried (beaten parry: no damage, no venom). On a hit: damage, and a CON save against 10 + her attack bonus or slowed (half movement) until the end of their next turn. If the hero was already slowed, a failed save paralyses them instead until the end of their next turn (no actions; attacks against them have advantage). On a miss: nothing."
    },
    {
      "name": "Scourge Frenzy",
      "dice": "1d6",
      "range": 2,
      "target": "a",
      "text": "Her heavy attack: three snake heads strike at once. Three attack rolls (1d6 each), split as you like between heroes within 2 squares. Each can be parried. No venom on these. On a miss: nothing for that strike."
    },
    {
      "name": "Dark Blessing",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. One drow ally within 6 squares regains 2d6 x10 HP and has advantage on its next attack. If no drow ally is hurt, she uses Serpent Scourge instead."
    },
    {
      "name": "Kneel",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. She commands one hero within 6 squares: WIS save against 10 + her attack bonus or they fall prone. Can't be dodged or parried. On a success: nothing."
    },
    {
      "name": "Voice of the Queen",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of the Drow Queen's caves, her voice among the warriors, for a level 3-4 party: HP 380, AC 14, size 1x1, speed 6, sees in the dark. Roll a d4: 1 Serpent Scourge, 2 Scourge Frenzy, 3 Dark Blessing, 4 Kneel. She stays behind the warriors. When she dies, every drow within 6 squares loses heart: disadvantage on its next attack."
    }
  ],
  "Svartalfheim: Drow Arachnomancer (mini-boss)": [
    {
      "name": "Hooked Knife",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "His light attack: attack roll vs one adjacent hero. Can be parried. On a miss: nothing."
    },
    {
      "name": "Swarm Bolt",
      "dice": "1d10",
      "range": 6,
      "target": "s",
      "text": "A spell: attack roll vs one hero up to 6 squares away with a bolt of spiders. Dodge only. On a hit: damage, and a CON save against 10 + his attack bonus or slowed (half movement) until the end of their next turn. If the hero was already slowed, a failed save paralyses them instead until the end of their next turn (no actions; attacks against them have advantage). On a miss: nothing."
    },
    {
      "name": "Crawling Carpet",
      "dice": "2d6",
      "range": 6,
      "target": "a",
      "text": "A 3x3 zone of spiders up to 6 squares away for 2 rounds (mark it as a Poison danger zone). A hero who starts their turn inside makes a DEX save against 10 + his attack bonus: full damage on a fail, half on a success. Fire burns the zone away (an action). Dodge only. Only one carpet at a time."
    },
    {
      "name": "Spiders Under the Skin",
      "dice": "2d6",
      "range": 6,
      "target": "s",
      "text": "No attack roll: one hero within 6 squares makes a CON save against 10 + his attack bonus. On a fail, at the start of their next turn they take the damage and are slowed until the end of that turn. Can't be dodged or parried. On a success: nothing."
    },
    {
      "name": "Brood Swarm",
      "dice": "0",
      "range": 2,
      "target": "a",
      "text": "No damage. 2 Spider Swarms rise on free squares next to him (at most 4 on the map; if 4 are already out, he uses Swarm Bolt instead). Each swarm: HP 60, AC 12, size 1x1, speed 6; bite 1d6 vs an adjacent hero, attack roll, can be parried; on a hit, CON save or slowed. They act right after him."
    },
    {
      "name": "Scatter",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "No damage. He bursts into spiders and re-forms on a free square up to 8 squares away (this movement never gives free attacks). His next attack has advantage."
    },
    {
      "name": "Master of the Swarm",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss of the Drow Queen's caves, a drow mage whose body is half spiders, for a level 3-4 party: HP 850, AC 15, size 1x1, speed 7. Roll a d6: 1 Hooked Knife, 2 Swarm Bolt, 3 Crawling Carpet, 4 Spiders Under the Skin, 5 Brood Swarm, 6 Scatter. At 425 HP his body comes apart: his AC drops to 13, but light and heavy attacks deal only half damage to him; fire and abilities deal full damage."
    }
  ],
  "Svartalfheim: Bulette (mini-boss)": [
    {
      "name": "Shark Bite",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero. Can be parried. On a miss: nothing."
    },
    {
      "name": "Claw Rake",
      "dice": "2d8",
      "range": 1,
      "target": "a",
      "text": "Its heavy attack: both front claws, one attack roll per adjacent hero. A parry still takes half. On a miss: nothing for that hero."
    },
    {
      "name": "Deadly Leap",
      "dice": "3d6",
      "range": 6,
      "target": "a",
      "text": "No attack roll: it leaps up to 6 squares and lands on a 3x3 area (this movement never gives free attacks). Every hero under it makes a DEX save against 10 + its attack bonus: fail, full damage and knocked prone; success, half damage and pushed to the nearest free square. Dodge only."
    },
    {
      "name": "Burrow",
      "dice": "0",
      "range": 20,
      "target": "s",
      "text": "No damage. It dives underground and can't be targeted. Announce \"the ground trembles under [hero]\" and mark that hero's square (it chooses a hero standing on the ground: one on a rock ledge or climbing can't be chosen). Its next turn is always Erupt."
    },
    {
      "name": "Erupt",
      "dice": "2d10",
      "range": 20,
      "target": "a",
      "text": "Only on the turn after Burrow: it bursts up under the marked square. Every hero in the 3x3 around it makes a DEX save against 10 + its attack bonus: fail, full damage and knocked prone; success, half damage. Dodge only. After erupting it is exposed: attacks against it have advantage until its next turn."
    },
    {
      "name": "The Land Shark",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss tunnelling through the Drow Queen's caves, for a level 3-4 party: HP 1,000, AC 17, size 3x3, speed 8, burrow 6, can't be knocked prone. Roll a d6: 1 Shark Bite, 2 Claw Rake, 3 Deadly Leap, 4 Burrow (then Erupt next turn), 5 Shark Bite, 6 Claw Rake. TREMORSENSE: it senses anyone on the ground; heroes on rock ledges or climbing can't be targeted by Burrow. At 500 HP its armour cracks: AC drops to 15, but it Burrows every other turn (alternate a Burrow turn, an Erupt turn, then a rolled turn)."
    }
  ],
  "Vanaheim: Thornweave Dryad (claws)": [
    {
      "name": "Thorn Talons",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Her light attack: attack roll vs one adjacent hero with her long thorn claws. Can be parried. On a miss: nothing. Roll a d4 for her turn: 1 Thorn Talons, 2 Briar Rake, 3 Treestride, 4 Thorn Talons."
    },
    {
      "name": "Briar Rake",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "Her heavy attack: both claw hands rake one adjacent hero. Attack roll. A parry still takes half. On a hit: damage, and a CON save against 10 + her attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. On a miss: nothing."
    },
    {
      "name": "Treestride",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "No damage. She steps into a living tree or sapling within 1 square and out of another one up to 8 squares away, onto a free square next to a hero (never gives free attacks). Her next attack has advantage. If no tree is within 1 square of her, she uses Thorn Talons instead."
    },
    {
      "name": "Heartwood Bond",
      "dice": "0",
      "range": 1,
      "target": "a",
      "text": "Passive, no action (never rolled). While she stands within 1 square of a living tree (or a sapling), she has +2 AC and heals 20 HP at the start of her turn. A tree that takes 50 fire damage withers and stops counting; a sapling dies to any fire. Pull her into the open or burn her tree. GM applies it."
    }
  ],
  "Vanaheim: Thornweave Dryad (root orb)": [
    {
      "name": "Briar Orb",
      "dice": "1d12",
      "range": 8,
      "target": "s",
      "text": "She hurls her woven ball of roots at one hero up to 8 squares away (it tears itself back to her hands). Attack roll. Dodge only. On a hit: damage and pushed 1 square away from her. On a miss: nothing. Roll a d4 for her turn: 1 Briar Orb, 2 Grasping Vines, 3 Seed a Sapling, 4 Wilting Pulse."
    },
    {
      "name": "Grasping Vines",
      "dice": "1d10",
      "range": 6,
      "target": "a",
      "text": "No attack roll: vines burst from the ground in a 2x2 area up to 6 squares away. Each hero inside makes a STR save against 10 + her attack bonus: fail, full damage and restrained (STR check against the same number as an action to break free; any fire frees them at once); success, half damage and not held. Dodge only."
    },
    {
      "name": "Seed a Sapling",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. She plants a sapling on a free square up to 6 squares away (mark it: AC 10, 50 HP, dies to any fire). It counts as a living tree for every dryad's Heartwood Bond and Treestride. At most 2 of her saplings at once: with 2 up, she uses Briar Orb instead. Kill her or burn the saplings, or the open ground stops being safe."
    },
    {
      "name": "Wilting Pulse",
      "dice": "1d8",
      "range": 3,
      "target": "a",
      "text": "No attack roll: Kernunos's rot leaks through her orb in a pulse. Every hero within 3 squares of her takes the damage and makes a CON save against 10 + her attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. Dodge only."
    },
    {
      "name": "Heartwood Bond",
      "dice": "0",
      "range": 1,
      "target": "a",
      "text": "Passive, no action (never rolled). While she stands within 1 square of a living tree (or a sapling), she has +2 AC and heals 20 HP at the start of her turn. A tree that takes 50 fire damage withers and stops counting; a sapling dies to any fire. Pull her into the open or burn her tree. GM applies it."
    }
  ],
  "Vanaheim: Thornweave Dryad (bow)": [
    {
      "name": "Thornshaft",
      "dice": "1d12",
      "range": 12,
      "target": "s",
      "text": "Her light attack: a thorned arrow at one hero up to 12 squares away. Attack roll. Dodge only. On a miss: nothing. Roll a d4 for her turn: 1 Thornshaft, 2 Rootbind Arrow, 3 Rotbloom Arrow, 4 Thornshaft. If a hero starts their turn next to her, her next turn is always Fade into the Canopy instead (rush her)."
    },
    {
      "name": "Rootbind Arrow",
      "dice": "1d8",
      "range": 12,
      "target": "s",
      "text": "Attack roll vs one hero up to 12 squares away. Dodge only. On a hit: damage, and the arrow sprouts roots: restrained until they pass a STR check against 10 + her attack bonus (an action) or an adjacent ally cuts them free (an action). On a miss: nothing."
    },
    {
      "name": "Rotbloom Arrow",
      "dice": "1d10",
      "range": 10,
      "target": "a",
      "text": "No attack roll: the arrow's bud bursts in a 2x2 area up to 10 squares away. Each hero inside makes a CON save against 10 + her attack bonus: fail, full damage and Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. Success: half damage. Dodge only."
    },
    {
      "name": "Fade into the Canopy",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. She moves up to 6 squares to a free square next to a living tree or sapling (this movement never gives free attacks). Until her next turn, ranged attacks and spells against her have disadvantage. With nowhere to go, she uses Thornshaft instead."
    },
    {
      "name": "Heartwood Bond",
      "dice": "0",
      "range": 1,
      "target": "a",
      "text": "Passive, no action (never rolled). While she stands within 1 square of a living tree (or a sapling), she has +2 AC and heals 20 HP at the start of her turn. A tree that takes 50 fire damage withers and stops counting; a sapling dies to any fire. Pull her into the open or burn her tree. GM applies it."
    }
  ],
  "Vanaheim: Thornweave Dryad (blades)": [
    {
      "name": "Sickle Flurry",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Her light attack: two quick cuts of her forearm blades at one adjacent hero, each with its own attack roll and damage. Can be parried (one parry per cut). On a miss: nothing. Roll a d4 for her turn: 1 Sickle Flurry, 2 Leaping Reap, 3 Mantis Guard, 4 Sickle Flurry."
    },
    {
      "name": "Leaping Reap",
      "dice": "2d10",
      "range": 4,
      "target": "s",
      "text": "Her heavy attack: she leaps up to 4 squares (this movement never gives free attacks) and cuts one hero she lands next to. Attack roll. Dodge only. On a hit: damage, and a CON save against 10 + her attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. On a miss: nothing."
    },
    {
      "name": "Mantis Guard",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "No damage. She raises her blades. Until the start of her next turn, the first melee attack against her automatically misses and she counters that hero for 1d12 (her own attack roll; can be parried). Ranged attacks, spells and area damage ignore the guard; a weak hit can bait it out first."
    },
    {
      "name": "Heartwood Bond",
      "dice": "0",
      "range": 1,
      "target": "a",
      "text": "Passive, no action (never rolled). While she stands within 1 square of a living tree (or a sapling), she has +2 AC and heals 20 HP at the start of her turn. A tree that takes 50 fire damage withers and stops counting; a sapling dies to any fire. Pull her into the open or burn her tree. GM applies it."
    }
  ],
  "Vanaheim: Naelithir Gladeguard, West knight (elite)": [
    {
      "name": "Thornspear Thrust",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "His light attack: attack roll vs one hero up to 2 squares away, the spear past the edge of his shield. Can be parried. On a miss: nothing."
    },
    {
      "name": "Impaling Lunge",
      "dice": "2d10",
      "range": 3,
      "target": "s",
      "text": "His heavy attack: a long lunge at one hero up to 3 squares away. Attack roll. A parry still takes half. On a hit: damage, and a CON save against 10 + his attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. On a miss: nothing."
    },
    {
      "name": "Gladeguard Rush",
      "dice": "2d10",
      "range": 4,
      "target": "a",
      "text": "No attack roll: he charges 4 squares in a straight line behind his shield (never gives free attacks). Every hero in the line takes the damage, is pushed 2 squares aside and makes a STR save against 10 + his attack bonus or falls prone; success, half damage and still pushed. Dodge only."
    },
    {
      "name": "Rootfast",
      "dice": "1d12",
      "range": 1,
      "target": "a",
      "text": "Roots grow from his boots: until the start of his next turn he can't be moved, and the first hero who moves into a square next to him takes a spear jab (attack roll, the damage; can be parried). No damage if nobody comes close."
    },
    {
      "name": "Bark Bulwark",
      "dice": "0",
      "range": 1,
      "target": "a",
      "text": "Passive, no action (never rolled). Attacks against him from his front (the side his shield faces) have disadvantage; from his sides and back they are normal. After each hero's turn, turn him to face the last hero who hit him. Split up and hit him from two sides. GM applies it."
    },
    {
      "name": "Heartseed of the West",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. One of Kernunos's four knights, his generals (Naelithir Gladeguard elite), the Wall: he holds the west gate in front of its Oakendryad Warden, for a level 4 party: HP 600, AC 16, size 2x2, speed 5, can't be knocked prone. Roll a d6: 1 Thornspear Thrust, 2 Impaling Lunge, 3 Gladeguard Rush, 4 Rootfast, 5 Thornspear Thrust, 6 Thornspear Thrust. BARK BULWARK is always on (see its row). HEARTSEED: at 300 HP his chest bark splits and Kernunos's seed glows gold through it: from then on his AC is 14 and fire damage on him deals +1d6. THE KEY: he carries the key to Halcyon Grove's North door; it drops when he dies and stays with the heroes. Elite: he comes back after an altar rest. The quarter rots only when its Warden dies, not the knight."
    }
  ],
  "Vanaheim: Naelithir Gladeguard, East knight (elite)": [
    {
      "name": "Glaive Thrust",
      "dice": "1d12",
      "range": 3,
      "target": "s",
      "text": "His light attack: attack roll vs one hero up to 3 squares away. Can be parried. On a miss: nothing."
    },
    {
      "name": "Glaive Sweep",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "His heavy attack: a wide arc through every hero in front of him within 2 squares, one attack roll per hero. A parry still takes half. On a miss: nothing for that hero."
    },
    {
      "name": "Rootcall",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "No damage. He points his open hand at one hero up to 8 squares away: roots burst up and grab them. STR save against 10 + his attack bonus or dragged up to 4 squares toward him (no free attacks) and restrained until they pass a STR check against the same number (an action). Any fire frees them at once. Dodge only."
    },
    {
      "name": "Thicket Wall",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. A straight wall of thorns 4 squares long rises up to 6 squares away (not on a hero's square). It blocks movement and line of sight, has AC 10 and 100 HP, and burns away at once to 30+ fire. At most 2 walls at once: with 2 up, he uses Glaive Thrust instead. He reshapes the arena; bring fire."
    },
    {
      "name": "Rotvine Lash",
      "dice": "2d8",
      "range": 4,
      "target": "s",
      "text": "The vines hanging from his armour whip one hero up to 4 squares away. Attack roll. Dodge only. On a hit: damage, and a CON save against 10 + his attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. On a miss: nothing."
    },
    {
      "name": "Heartseed of the East",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. One of Kernunos's four knights, his generals (Naelithir Gladeguard elite), the Rootcaller: he holds the east gate in front of its Oakendryad Warden, for a level 5 party: HP 600, AC 16, size 2x2, speed 5, can't be knocked prone. Roll a d6: 1 Glaive Thrust, 2 Glaive Sweep, 3 Rootcall, 4 Thicket Wall, 5 Rotvine Lash, 6 Glaive Thrust. HEARTSEED: at 300 HP his chest bark splits and Kernunos's seed glows gold through it: from then on his AC is 14 and fire damage on him deals +1d6. He carries no key: behind him waits the last Warden. Elite: he comes back after an altar rest. The quarter rots only when its Warden dies, not the knight."
    }
  ],
  "Vanaheim: Naelithir Gladeguard, South knight (elite)": [
    {
      "name": "Gladeblade Cut",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "His light attack: attack roll vs one adjacent hero with the curved sword. Can be parried. On a miss: nothing."
    },
    {
      "name": "Answering Blade",
      "dice": "2d8",
      "range": 1,
      "target": "a",
      "text": "No attack this turn: he raises his shield and waits. Until the start of his next turn, every melee attack that misses him gets a counter-cut at that hero (his attack roll, the damage; can be parried). Area damage and spells ignore the stance. Don't swing wildly at him."
    },
    {
      "name": "Knotwood Slam",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Attack roll vs one adjacent hero with the shield. On a hit: damage, and a STR save against 10 + his attack bonus or pushed 2 squares and knocked prone. Can be parried (beaten parry: no damage, no push). On a miss: nothing."
    },
    {
      "name": "Thrice-Cut",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Three fast cuts at one adjacent hero, each with its own attack roll and damage. Can be parried (one parry per cut). On a miss: nothing for that cut."
    },
    {
      "name": "Rotting Edge",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "His heavy attack: the rotting edge of his sword at one adjacent hero. Attack roll. A parry still takes half. On a hit: damage, and a CON save against 10 + his attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. On a miss: nothing."
    },
    {
      "name": "Heartseed of the South",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. One of Kernunos's four knights, his generals (Naelithir Gladeguard elite), the Duelist: he holds the south gate in front of its Oakendryad Warden, for a level 5 party: HP 600, AC 16, size 2x2, speed 5, can't be knocked prone. Roll a d6: 1 Gladeblade Cut, 2 Answering Blade, 3 Knotwood Slam, 4 Thrice-Cut, 5 Rotting Edge, 6 Gladeblade Cut. HEARTSEED: at 300 HP his chest bark splits and Kernunos's seed glows gold through it: from then on his AC is 14 and fire damage on him deals +1d6. THE KEY: he carries the key to Halcyon Grove's East door; it drops when he dies and stays with the heroes. Elite: he comes back after an altar rest. The quarter rots only when its Warden dies, not the knight."
    }
  ],
  "Vanaheim: Naelithir Gladeguard, North knight (elite)": [
    {
      "name": "Staff Strike",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "His light attack: attack roll vs one hero up to 2 squares away with the thorned staff. Can be parried. On a miss: nothing. While the staff is planted (Plant the Staff) he strikes with his fist instead: same roll, range 1."
    },
    {
      "name": "Grove's Call",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. 2 Thornweave Dryads (any pose; roll a d4: 1 claws, 2 root orb, 3 bow, 4 blades) step out of trees within 6 squares of him and act right after him. Never more than 2 of his dryads at once: with 2 up, he uses Thornburst instead."
    },
    {
      "name": "Thornburst",
      "dice": "3d8",
      "range": 8,
      "target": "a",
      "text": "No attack roll: black thorns burst from the ground in a 3x3 area up to 8 squares away. Each hero inside makes a DEX save against 10 + his attack bonus: fail, full damage; success, half. Dodge only."
    },
    {
      "name": "Plant the Staff",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. He plants his staff on a square next to him. While it stands, he and every ally within 6 squares heal 40 HP at the start of his turn. The staff has AC 14 and 100 HP and falls to 50+ fire; once it falls he must spend his next turn picking it up (no roll). If it's already planted, he uses Thornburst instead."
    },
    {
      "name": "Withering Crown",
      "dice": "2d8",
      "range": 3,
      "target": "a",
      "text": "No attack roll: rot bleeds from his great horns in a ring. Every hero within 3 squares takes the damage and makes a CON save against 10 + his attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. Dodge only."
    },
    {
      "name": "Heartseed of the North",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. One of Kernunos's four knights, his generals (Naelithir Gladeguard elite), the Eldest: he holds the north gate in front of its Oakendryad Warden, for a level 4 party: HP 600, AC 16, size 2x2, speed 5, can't be knocked prone. Roll a d6: 1 Staff Strike, 2 Grove's Call, 3 Thornburst, 4 Plant the Staff, 5 Withering Crown, 6 Staff Strike. He is the oldest of the four; his dryads fight to the last while he lives. HEARTSEED: at 300 HP his chest bark splits and Kernunos's seed glows gold through it: from then on his AC is 14 and fire damage on him deals +1d6. THE KEY: he carries the key to Halcyon Grove's South door; it drops when he dies and stays with the heroes. Elite: he comes back after an altar rest. The quarter rots only when its Warden dies, not the knight."
    }
  ],
  "Vanaheim: Oakendryad, West Warden (guardian)": [
    {
      "name": "Oaken Stomp",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: a huge root-foot stamps on one adjacent hero. Attack roll. Can be parried. On a hit: damage, and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing."
    },
    {
      "name": "Scythe Arm",
      "dice": "3d8",
      "range": 2,
      "target": "a",
      "text": "Its heavy attack: the great scythe arm sweeps through every hero in front of it within 2 squares, one attack roll per hero. A parry still takes half. On a miss: nothing for that hero."
    },
    {
      "name": "Thornvine Lash",
      "dice": "1d12",
      "range": 4,
      "target": "s",
      "text": "The thorny vines trailing from its claw lash one hero up to 4 squares away. Attack roll. Dodge only. On a hit: damage and pulled 2 squares toward it (no free attacks). On a miss: nothing."
    },
    {
      "name": "Rot Pollen",
      "dice": "3d8",
      "range": 3,
      "target": "a",
      "text": "(Bloom) No attack roll: the great flower opens and blows a 3-square cone of pollen. Each hero inside makes a CON save against 10 + its attack bonus: fail, full damage and Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. Success: half damage. Dodge only. The flower stays open until its next turn."
    },
    {
      "name": "Heart in the Bloom",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Guardian: the West Warden of Kernunos (the Reaper), an Oakendryad guarding the west gate of his forest, for a level 4 party: HP 1500, AC 16, size 3x3, speed 5, can't be pushed, pulled or knocked prone. Roll a d6: 1 Oaken Stomp, 2 Scythe Arm, 3 Thornvine Lash, 4 Rot Pollen, 5 Scythe Arm, 6 Oaken Stomp. HEART IN THE BLOOM: the dryad inside the great flower holds Kernunos's heartseed for this quarter. The flower stays shut, except that each (Bloom) move opens it until the start of its next turn: while open, attacks against it have advantage and fire damage on it is doubled. Wait for the bloom, then strike. At 750 HP the husk cracks and the petals can't close fully: from then on its AC is 14. When it dies the seed turns black and its quarter of the forest begins to rot (from the next scene there). Kernunos's grove opens only once all four Wardens are dead. Its Naelithir Gladeguard knights patrol that quarter."
    }
  ],
  "Vanaheim: Oakendryad, East Warden (guardian)": [
    {
      "name": "Oaken Stomp",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: a huge root-foot stamps on one adjacent hero. Attack roll. Can be parried. On a hit: damage, and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing."
    },
    {
      "name": "Hammerfist",
      "dice": "3d8",
      "range": 2,
      "target": "s",
      "text": "Its heavy attack: the huge raised fist smashes down on one hero up to 2 squares away. Attack roll. A parry still takes half. On a hit: damage, pushed 2 squares, and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing."
    },
    {
      "name": "Crushing Grip",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Attack roll vs one hero up to 2 squares away. Dodge only. On a hit: damage, and the hero is held in its claw (restrained) and takes 2d8 again at the start of each of its turns, until they pass a STR check against 10 + its attack bonus (an action) or allies deal 100 damage to it. One hero held at a time: while holding one, it uses Hammerfist instead. On a miss: nothing."
    },
    {
      "name": "Nectar Lure",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "(Bloom) No damage. The flower opens and a sweet golden scent spills out. Every hero within 6 squares makes a WIS save against 10 + its attack bonus or is lured: on their next turn they must spend their movement coming toward it. Taking any damage ends the lure. Can't be dodged or parried. The flower stays open until its next turn."
    },
    {
      "name": "Heart in the Bloom",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Guardian: the East Warden of Kernunos (the Crusher), an Oakendryad guarding the east gate of his forest, for a level 5 party: HP 1550, AC 16, size 3x3, speed 5, can't be pushed, pulled or knocked prone. Roll a d6: 1 Oaken Stomp, 2 Hammerfist, 3 Crushing Grip, 4 Nectar Lure, 5 Hammerfist, 6 Oaken Stomp. HEART IN THE BLOOM: the dryad inside the great flower holds Kernunos's heartseed for this quarter. The flower stays shut, except that each (Bloom) move opens it until the start of its next turn: while open, attacks against it have advantage and fire damage on it is doubled. Wait for the bloom, then strike. At 775 HP the husk cracks and the petals can't close fully: from then on its AC is 14. When it dies the seed turns black and its quarter of the forest begins to rot (from the next scene there). Kernunos's grove opens only once all four Wardens are dead. Its Naelithir Gladeguard knights patrol that quarter."
    }
  ],
  "Vanaheim: Oakendryad, South Warden (guardian)": [
    {
      "name": "Oaken Stomp",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: a huge root-foot stamps on one adjacent hero. Attack roll. Can be parried. On a hit: damage, and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing."
    },
    {
      "name": "Raking Claws",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Its heavy attack: the long claws rake one hero up to 2 squares away. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Boulder Hurl",
      "dice": "3d8",
      "range": 10,
      "target": "a",
      "text": "No attack roll: it rips up a crystal boulder and hurls it at a 2x2 area up to 10 squares away. Each hero inside makes a DEX save against 10 + its attack bonus: fail, full damage and knocked prone; success, half. Dodge only. It can't throw while a hero is next to it: then it uses Raking Claws instead. Close in."
    },
    {
      "name": "Seed Volley",
      "dice": "1d12",
      "range": 8,
      "target": "a",
      "text": "(Bloom) The flower opens and fires hard seeds at up to 3 heroes within 8 squares, one attack roll each. Dodge only. On a hit: damage, and a CON save against 10 + its attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. The flower stays open until its next turn."
    },
    {
      "name": "Heart in the Bloom",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Guardian: the South Warden of Kernunos (the Hurler), an Oakendryad guarding the south gate of his forest, for a level 5 party: HP 1400, AC 15, size 3x3, speed 5, can't be pushed, pulled or knocked prone. Roll a d6: 1 Oaken Stomp, 2 Raking Claws, 3 Boulder Hurl, 4 Seed Volley, 5 Boulder Hurl, 6 Raking Claws. HEART IN THE BLOOM: the dryad inside the great flower holds Kernunos's heartseed for this quarter. The flower stays shut, except that each (Bloom) move opens it until the start of its next turn: while open, attacks against it have advantage and fire damage on it is doubled. Wait for the bloom, then strike. At 700 HP the husk cracks and the petals can't close fully: from then on its AC is 13. When it dies the seed turns black and its quarter of the forest begins to rot (from the next scene there). Kernunos's grove opens only once all four Wardens are dead. Its Naelithir Gladeguard knights patrol that quarter."
    }
  ],
  "Vanaheim: Oakendryad, North Warden (guardian)": [
    {
      "name": "Oaken Stomp",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: a huge root-foot stamps on one adjacent hero. Attack roll. Can be parried. On a hit: damage, and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing."
    },
    {
      "name": "Scythe Arm",
      "dice": "3d8",
      "range": 2,
      "target": "a",
      "text": "Its heavy attack: the great scythe arm sweeps through every hero in front of it within 2 squares, one attack roll per hero. A parry still takes half. On a miss: nothing for that hero."
    },
    {
      "name": "Stoneclub Quake",
      "dice": "3d8",
      "range": 2,
      "target": "a",
      "text": "No attack roll: the crystal-crusted club slams the ground. Every hero within 2 squares makes a DEX save against 10 + its attack bonus: fail, full damage and knocked prone; success, half. Dodge only."
    },
    {
      "name": "Blight Blossom",
      "dice": "4d8",
      "range": 3,
      "target": "a",
      "text": "(Bloom) No attack roll: the flower bursts fully open and rot rolls out. Every hero within 3 squares makes a CON save against 10 + its attack bonus: fail, full damage and Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. Success: half damage. Dodge only. Never twice in a row (roll again). The flower stays open until its next turn."
    },
    {
      "name": "Heart in the Bloom",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Guardian: the North Warden of Kernunos (the Juggernaut), an Oakendryad guarding the north gate of his forest, for a level 4 party: HP 1600, AC 17, size 3x3, speed 5, can't be pushed, pulled or knocked prone. Roll a d6: 1 Oaken Stomp, 2 Scythe Arm, 3 Stoneclub Quake, 4 Blight Blossom, 5 Scythe Arm, 6 Oaken Stomp. The strongest of the four. HEART IN THE BLOOM: the dryad inside the great flower holds Kernunos's heartseed for this quarter. The flower stays shut, except that each (Bloom) move opens it until the start of its next turn: while open, attacks against it have advantage and fire damage on it is doubled. Wait for the bloom, then strike. At 800 HP the husk cracks and the petals can't close fully: from then on its AC is 15. When it dies the seed turns black and its quarter of the forest begins to rot (from the next scene there). Kernunos's grove opens only once all four Wardens are dead. Its Naelithir Gladeguard knights patrol that quarter."
    }
  ],
  "Vanaheim: Miranil Gladehunter (hornblower, elite)": [
    {
      "name": "Axe Chop",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "His light attack: attack roll vs one hero up to 2 squares away with the long axe. Can be parried. On a miss: nothing."
    },
    {
      "name": "Felling Blow",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "His heavy attack: the long axe falls on one hero up to 2 squares away. Attack roll. A parry still takes half. On a miss: nothing."
    },
    {
      "name": "Trampling Charge",
      "dice": "2d10",
      "range": 8,
      "target": "a",
      "text": "No attack roll: he gallops in a straight line of at least 4 clear squares, up to 8 (never gives free attacks). Every hero in the line takes the damage and makes a DEX save against 10 + his attack bonus: fail, full damage and knocked prone; success, half. Dodge only. It needs room: if no straight line of 4 clear squares is open (trees, thickets, walls), he uses his light attack instead. Fight them among the trees."
    },
    {
      "name": "Horn of the Hunt",
      "dice": "0",
      "range": 10,
      "target": "a",
      "text": "The rider's move, every turn (no roll, no damage). She blows her war horn: every ally within 10 squares (her mount included) may move up to 3 squares at once (never gives free attacks). Kill her first, or the whole fight speeds up."
    },
    {
      "name": "Rider and Mount",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite: a Miranil Gladehunter of Kernunos's Wild Hunt (the Hornblower), a centaur with a small rider on his back, for a level 4-5 party. One 2x2 token, two HP pools. CENTAUR: HP 450, AC 15, speed 10. RIDER: HP 120, AC 15, rides on the token (heroes choose which one they attack). Each turn the centaur rolls a d4: 1 Axe Chop, 2 Felling Blow, 3 Trampling Charge, 4 Axe Chop; the rider also uses Horn of the Hunt every turn, no roll. RIDER AND MOUNT: kill the rider first and the centaur goes mad with grief (advantage on his attacks, but AC 13, and he always goes after her killer). Kill the centaur first and she falls prone and fights on foot (speed 5, still uses Horn of the Hunt). Both come back after an altar rest."
    }
  ],
  "Vanaheim: Miranil Gladehunter (lancer, elite)": [
    {
      "name": "Centaur Blade",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "His light attack: attack roll vs one adjacent hero with the sword, from the gallop. Can be parried. On a miss: nothing."
    },
    {
      "name": "Antler Butt",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "His heavy attack: he rams one adjacent hero with his antlered helm. Attack roll. A parry still takes half. On a hit: damage, pushed 2 squares, and a STR save against 10 + his attack bonus or knocked prone. On a miss: nothing."
    },
    {
      "name": "Trampling Charge",
      "dice": "2d10",
      "range": 8,
      "target": "a",
      "text": "No attack roll: he gallops in a straight line of at least 4 clear squares, up to 8 (never gives free attacks). Every hero in the line takes the damage and makes a DEX save against 10 + his attack bonus: fail, full damage and knocked prone; success, half. Dodge only. It needs room: if no straight line of 4 clear squares is open (trees, thickets, walls), he uses his light attack instead. Fight them among the trees."
    },
    {
      "name": "Lance Thrust",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "The rider's move, every turn (no roll): attack roll vs one hero up to 2 squares away with her long lance. Can be parried. On a miss: nothing. During a Trampling Charge her lance also strikes the first hero in the line for this damage (no extra roll; a successful DEX save avoids it)."
    },
    {
      "name": "Rider and Mount",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite: a Miranil Gladehunter of Kernunos's Wild Hunt (the Lancer), a centaur with a small rider on his back, for a level 4-5 party. One 2x2 token, two HP pools. CENTAUR: HP 450, AC 15, speed 10. RIDER: HP 120, AC 15, rides on the token (heroes choose which one they attack). Each turn the centaur rolls a d4: 1 Centaur Blade, 2 Antler Butt, 3 Trampling Charge, 4 Centaur Blade; the rider also uses Lance Thrust every turn, no roll. RIDER AND MOUNT: kill the rider first and the centaur goes mad with grief (advantage on his attacks, but AC 13, and he always goes after her killer). Kill the centaur first and she falls prone and fights on foot (speed 5, still uses Lance Thrust). Both come back after an altar rest."
    }
  ],
  "Vanaheim: Miranil Gladehunter (skirmisher, elite)": [
    {
      "name": "Javelin Throw",
      "dice": "1d12",
      "range": 10,
      "target": "s",
      "text": "His light attack: a javelin at one hero up to 10 squares away. Attack roll. Dodge only. On a miss: nothing."
    },
    {
      "name": "Rearing Hooves",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "His heavy attack: he rears and brings his front hooves down on one adjacent hero. Attack roll. Dodge only. On a hit: damage, and a STR save against 10 + his attack bonus or knocked prone. On a miss: nothing."
    },
    {
      "name": "Trampling Charge",
      "dice": "2d10",
      "range": 8,
      "target": "a",
      "text": "No attack roll: he gallops in a straight line of at least 4 clear squares, up to 8 (never gives free attacks). Every hero in the line takes the damage and makes a DEX save against 10 + his attack bonus: fail, full damage and knocked prone; success, half. Dodge only. It needs room: if no straight line of 4 clear squares is open (trees, thickets, walls), he uses his light attack instead. Fight them among the trees."
    },
    {
      "name": "Saddle Cut",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "The rider's move, every turn (no roll): attack roll vs one adjacent hero with her short sword, with advantage if they're prone. Can be parried. On a miss: nothing. The hooves knock you down; she cuts."
    },
    {
      "name": "Rider and Mount",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite: a Miranil Gladehunter of Kernunos's Wild Hunt (the Skirmisher), a centaur with a small rider on his back, for a level 4-5 party. One 2x2 token, two HP pools. CENTAUR: HP 450, AC 15, speed 10. RIDER: HP 120, AC 15, rides on the token (heroes choose which one they attack). Each turn the centaur rolls a d4: 1 Javelin Throw, 2 Rearing Hooves, 3 Trampling Charge, 4 Javelin Throw; the rider also uses Saddle Cut every turn, no roll. RIDER AND MOUNT: kill the rider first and the centaur goes mad with grief (advantage on his attacks, but AC 13, and he always goes after her killer). Kill the centaur first and she falls prone and fights on foot (speed 5, still uses Saddle Cut). Both come back after an altar rest."
    }
  ],
  "Vanaheim: Miranil Gladehunter (archer, elite)": [
    {
      "name": "Axe Haft",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "His light attack: a jab with the haft of his great axe at one adjacent hero. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Great Axe Cleave",
      "dice": "2d10",
      "range": 1,
      "target": "a",
      "text": "His heavy attack: the great axe sweeps through every hero in front of him within 1 square, one attack roll per hero. A parry still takes half. On a miss: nothing for that hero."
    },
    {
      "name": "Trampling Charge",
      "dice": "2d10",
      "range": 8,
      "target": "a",
      "text": "No attack roll: he gallops in a straight line of at least 4 clear squares, up to 8 (never gives free attacks). Every hero in the line takes the damage and makes a DEX save against 10 + his attack bonus: fail, full damage and knocked prone; success, half. Dodge only. It needs room: if no straight line of 4 clear squares is open (trees, thickets, walls), he uses his light attack instead. Fight them among the trees."
    },
    {
      "name": "Saddle Shot",
      "dice": "1d10",
      "range": 12,
      "target": "s",
      "text": "The rider's move, every turn (no roll): an arrow at one hero up to 12 squares away. Attack roll. Dodge only. On a miss: nothing. After she shoots, the pair may gallop up to 4 squares away (never gives free attacks). Hit and run: trap them in the trees."
    },
    {
      "name": "Rider and Mount",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite: a Miranil Gladehunter of Kernunos's Wild Hunt (the Archer), a centaur with a small rider on his back, for a level 4-5 party. One 2x2 token, two HP pools. CENTAUR: HP 450, AC 15, speed 10. RIDER: HP 120, AC 15, rides on the token (heroes choose which one they attack). Each turn the centaur rolls a d4: 1 Axe Haft, 2 Great Axe Cleave, 3 Trampling Charge, 4 Axe Haft; the rider also uses Saddle Shot every turn, no roll. RIDER AND MOUNT: kill the rider first and the centaur goes mad with grief (advantage on his attacks, but AC 13, and he always goes after her killer). Kill the centaur first and she falls prone and fights on foot (speed 5, still uses Saddle Shot). Both come back after an altar rest."
    }
  ],
  "Vanaheim: Wildpact Wyrdstrider (dancer)": [
    {
      "name": "Wyrd Blade",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero with the sword. Can be parried. On a miss: nothing."
    },
    {
      "name": "Leaping Cut",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "Its heavy attack: it leaps up to 3 squares (never gives free attacks) and cuts one hero it lands next to. Attack roll. Dodge only. On a miss: nothing."
    },
    {
      "name": "Wild Dance",
      "dice": "0",
      "range": 4,
      "target": "s",
      "text": "No damage. It spins and skips up to 4 squares (never gives free attacks) and has +2 AC until the start of its next turn; its next attack has advantage. Pin it down: a hero who restrains it or knocks it prone cancels the dance."
    },
    {
      "name": "Wyrd Passing",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "Passive, no action (never rolled). Wildpact Wyrdstrider (the dancer, ram helm, sword and buckler): mortals who swore themselves to Kernunos and wear the skulls of his beasts. HP 260, AC 15, speed 7, size 1, normal enemy. Roll a d4: 1 Wyrd Blade, 2 Leaping Cut, 3 Wild Dance, 4 Wyrd Blade. WYRD PASSING: when a Wyrdstrider dies, its pact flows to the others: every other Wyrdstrider within 6 squares heals 40 HP and has advantage on its next attack. Kill them together (area damage) or far apart. GM applies it."
    }
  ],
  "Vanaheim: Wildpact Wyrdstrider (reaver)": [
    {
      "name": "Poleaxe Hook",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "Its light attack: attack roll vs one hero up to 2 squares away. Can be parried. On a hit: damage, and a STR save against 10 + its attack bonus or hooked off their feet (knocked prone). On a miss: nothing."
    },
    {
      "name": "Overhead Hew",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Its heavy attack: the poleaxe comes straight down on one hero up to 2 squares away. Attack roll, with advantage if they're prone. A parry still takes half. On a miss: nothing."
    },
    {
      "name": "Skull Butt",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "It rams one adjacent hero with its cracked goat skull, rot seeping from the bone. Attack roll. Dodge only. On a hit: damage, and a CON save against 10 + its attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. On a miss: nothing."
    },
    {
      "name": "Wyrd Passing",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "Passive, no action (never rolled). Wildpact Wyrdstrider (the reaver, goat skull, poleaxe): mortals who swore themselves to Kernunos and wear the skulls of his beasts. HP 300, AC 14, speed 6, size 1, normal enemy. Roll a d4: 1 Poleaxe Hook, 2 Overhead Hew, 3 Skull Butt, 4 Poleaxe Hook. WYRD PASSING: when a Wyrdstrider dies, its pact flows to the others: every other Wyrdstrider within 6 squares heals 40 HP and has advantage on its next attack. Kill them together (area damage) or far apart. GM applies it."
    }
  ],
  "Vanaheim: Wildpact Wyrdstrider (stag shield)": [
    {
      "name": "Spear Jab",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: attack roll vs one hero up to 2 squares away, from behind its tall shield. Can be parried. On a miss: nothing."
    },
    {
      "name": "Antler Rush",
      "dice": "2d8",
      "range": 4,
      "target": "s",
      "text": "Its heavy attack: it runs up to 4 squares in a straight line and rams one hero with its great antlers. Attack roll. Dodge only. On a hit: damage and pushed 2 squares. On a miss: nothing."
    },
    {
      "name": "Sun-Eye Flare",
      "dice": "0",
      "range": 3,
      "target": "a",
      "text": "No damage. The eye on its shield flares gold: every hero within 3 squares in front of it makes a CON save against 10 + its attack bonus or is blinded until the end of their next turn (disadvantage on attacks, attacks against them have advantage). Heroes beside or behind it are safe. Can't be dodged or parried."
    },
    {
      "name": "Wyrd Passing",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "Passive, no action (never rolled). Wildpact Wyrdstrider (the stag shield, antlered skull, spear and tower shield): mortals who swore themselves to Kernunos and wear the skulls of his beasts. HP 340, AC 17, speed 5, size 1, normal enemy. Roll a d4: 1 Spear Jab, 2 Antler Rush, 3 Sun-Eye Flare, 4 Spear Jab. WYRD PASSING: when a Wyrdstrider dies, its pact flows to the others: every other Wyrdstrider within 6 squares heals 40 HP and has advantage on its next attack. Kill them together (area damage) or far apart. GM applies it."
    }
  ],
  "Vanaheim: Wildpact Wyrdstrider (shieldwarden)": [
    {
      "name": "Wyrd Blade",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero with the sword. Can be parried. On a miss: nothing."
    },
    {
      "name": "Ram Charge",
      "dice": "1d12",
      "range": 3,
      "target": "s",
      "text": "It charges up to 3 squares behind its kite shield into one hero. Attack roll. Can be parried (beaten parry: no damage, no push). On a hit: damage, pushed 2 squares, and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing."
    },
    {
      "name": "Pact Guard",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "No damage. It covers one adjacent ally with its shield: until the start of its next turn, attacks against that ally have disadvantage, and the first hit on that ally hits the Shieldwarden instead. Kill the guard first, or draw it away."
    },
    {
      "name": "Wyrd Passing",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "Passive, no action (never rolled). Wildpact Wyrdstrider (the shieldwarden, ram helm, kite shield and sword): mortals who swore themselves to Kernunos and wear the skulls of his beasts. HP 320, AC 16, speed 6, size 1, normal enemy. Roll a d4: 1 Wyrd Blade, 2 Ram Charge, 3 Pact Guard, 4 Wyrd Blade. WYRD PASSING: when a Wyrdstrider dies, its pact flows to the others: every other Wyrdstrider within 6 squares heals 40 HP and has advantage on its next attack. Kill them together (area damage) or far apart. GM applies it."
    }
  ],
  "Vanaheim: Baby Cockatrice": [
    {
      "name": "Toothed Peck",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero with its toothed beak. Can be parried. On a hit: damage, and a CON save against 10 + its attack bonus or the hero gains 1 Calcify (see Calcify). On a miss: nothing."
    },
    {
      "name": "Hatchling Lunge",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Its heavy attack: it lunges up to 2 squares at one hero, beak first. Attack roll. Dodge only. On a hit: damage, and a CON save against 10 + its attack bonus or the hero gains 1 Calcify. On a miss: nothing."
    },
    {
      "name": "Grit Spit",
      "dice": "0",
      "range": 4,
      "target": "s",
      "text": "No damage. It spits grey calcifying grit at one hero up to 4 squares away: CON save against 10 + its attack bonus or the hero gains 1 Calcify. Dodge only."
    },
    {
      "name": "Brood Screech",
      "dice": "0",
      "range": 3,
      "target": "a",
      "text": "No damage. It rears and screeches. Every hero within 3 squares makes a WIS save against 10 + its attack bonus or is frightened of it until the end of their next turn (can't move closer to it). The first time a chick screeches, the parent hears: if an adult Cockatrice lives in this part of the forest, it arrives at the edge of the fight 2 rounds later. Kill or silence the chicks fast. Only once per fight: after that, it uses Toothed Peck instead."
    },
    {
      "name": "Calcify",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Baby Cockatrice, normal enemy (usually two at a time, often near a nest of eggs), for a level 4-5 party: HP 210, AC 13, speed 6, size 1. Roll a d4: 1 Toothed Peck, 2 Hatchling Lunge, 3 Grit Spit, 4 Brood Screech. CALCIFY (the cockatrice's touch, a stone curse, not Kernunos's rot): each Calcify on a hero gives -2 speed. At 3 Calcify the hero turns to stone until the end of their next turn (can't act or move; damage on them is halved), then all their Calcify clears. An adjacent ally can chip the crust off (an action: remove 1 Calcify). Stone can't rot: a Rotting hero who turns to stone stops taking rot damage while stone."
    }
  ],
  "Vanaheim: Cockatrice (mini-boss)": [
    {
      "name": "Beak Crush",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "Its light attack: attack roll vs one hero up to 2 squares away with its hooked beak. Can be parried. On a hit: damage, and a CON save against 10 + its attack bonus or the hero gains 1 Calcify. On a miss: nothing."
    },
    {
      "name": "Wing Rake",
      "dice": "2d10",
      "range": 2,
      "target": "a",
      "text": "Its heavy attack: a clawed wing rakes through every hero in front of it within 2 squares, one attack roll per hero. A parry still takes half. On a miss: nothing for that hero."
    },
    {
      "name": "Stone Shriek",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage. It shrieks: every hero within 4 squares makes a CON save against 10 + its attack bonus or gains 1 Calcify. Can't be dodged or parried (it's sound); covering your ears does nothing."
    },
    {
      "name": "Calcifying Breath",
      "dice": "3d8",
      "range": 4,
      "target": "a",
      "text": "No attack roll: a 4-square cone of thick grey breath. Each hero inside makes a CON save against 10 + its attack bonus: fail, full damage and +1 Calcify; success, half damage. Dodge only. Never twice in a row (roll again)."
    },
    {
      "name": "Statue Smash",
      "dice": "3d8",
      "range": 2,
      "target": "s",
      "text": "It stamps on one hero within 2 squares who is turned to stone: attack roll with advantage, and this damage is NOT halved by the stone. The hero is freed (all Calcify clears) but takes the full blow. If no hero is stone, it uses Wing Rake instead. Chip your friends free before it gets there."
    },
    {
      "name": "The Statue Garden",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss of Kernunos's forest: the adult Cockatrice, for a level 5 party: HP 1,100, AC 15, size 3x3, speed 7, can't be knocked prone. Roll a d6: 1 Beak Crush, 2 Wing Rake, 3 Stone Shriek, 4 Calcifying Breath, 5 Statue Smash, 6 Beak Crush. Its lair is a garden of statues: as the forest rots, it turns its prey to stone so they won't rot, and hoards them. It comes when a Baby Cockatrice screeches (2 rounds later). PARENT'S FURY: if any of its chicks died in this fight, it arrives enraged: advantage on its first attack each turn. Kill the chicks quietly, or leave them be. At 550 HP it moults in a burst of grey feathers: AC drops to 13 but its speed becomes 9. CALCIFY (as the chicks): each Calcify on a hero gives -2 speed; at 3 Calcify the hero turns to stone until the end of their next turn (can't act or move; damage on them is halved), then all their Calcify clears. An adjacent ally can chip the crust off (an action: remove 1 Calcify). Stone can't rot: a Rotting hero who turns to stone stops taking rot damage while stone."
    }
  ],
  "Vanaheim: Dire Jackalope (mini-boss)": [
    {
      "name": "Gnashing Bite",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero with its tusked maw, with advantage if the hero is held by its tongue. Can be parried, unless the hero is held. On a miss: nothing."
    },
    {
      "name": "Clutching Tongue",
      "dice": "1d10",
      "range": 4,
      "target": "s",
      "text": "Its long tongue, ending in grasping fingers, shoots at one hero up to 4 squares away. Attack roll. Dodge only. On a hit: damage, pulled to a free square next to it and held (restrained) until they pass a STR check against 10 + its attack bonus (an action) or someone deals 50 damage to the tongue (AC 12). One hero held at a time: while holding one, it uses Gnashing Bite instead. On a miss: nothing."
    },
    {
      "name": "Warren Thump",
      "dice": "3d8",
      "range": 2,
      "target": "a",
      "text": "No attack roll: it thumps the ground with its huge hind foot. Every hero within 2 squares makes a DEX save against 10 + its attack bonus: fail, full damage and knocked prone; success, half. Dodge only."
    },
    {
      "name": "Spill the Warren",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "No damage. 2 Jackalopes burst out of its burrow holes (on free squares next to an open hole) and act right after it. Never more than 4 of its Jackalopes at once: with 4 up, or with every hole sealed, it uses Gnashing Bite instead."
    },
    {
      "name": "Bounding Leap",
      "dice": "2d10",
      "range": 6,
      "target": "a",
      "text": "No attack roll: it leaps up to 6 squares and crashes down on a 3x3 area (never gives free attacks). Every hero under it makes a DEX save against 10 + its attack bonus: fail, full damage and knocked prone; success, half and pushed to the nearest free square. Dodge only."
    },
    {
      "name": "Mother of the Warren",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss of Kernunos's forest: the Dire Jackalope, bloated mother of a warren gorged on the forest's rotting dead, for a level 5 party: HP 1,000, AC 14, size 3x3, speed 8. Roll a d6: 1 Gnashing Bite, 2 Clutching Tongue, 3 Warren Thump, 4 Spill the Warren, 5 Bounding Leap, 6 Gnashing Bite. THE WARREN: mark 2 burrow holes on the map (the sleeping kit-pile mini works as a hole marker: her young, still too small to fight). A hole is sealed by collapsing it (STR check DC 15 as an action, or 50 damage to the hole) or by 30+ fire into it. Seal the holes and the kits stop coming. BURSTING BLISTERS: the first time it drops to 500 HP, its swollen blisters burst: every hero within 2 squares makes a CON save against 10 + its attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away."
    }
  ],
  "Vanaheim: Jackalope": [
    {
      "name": "Sabre Bite",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero with its sabre fangs. Can be parried. On a miss: nothing."
    },
    {
      "name": "Antler Pounce",
      "dice": "2d8",
      "range": 4,
      "target": "s",
      "text": "Its heavy attack: it springs up to 4 squares (never gives free attacks) onto one hero. Attack roll. Dodge only. On a hit: damage, and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing."
    },
    {
      "name": "Spine Flick",
      "dice": "1d8",
      "range": 4,
      "target": "s",
      "text": "It arches its back and flicks bony spines at one hero up to 4 squares away. Attack roll. Dodge only. On a miss: nothing."
    },
    {
      "name": "Hit and Hop",
      "dice": "0",
      "range": 2,
      "target": "s",
      "text": "Passive, no action (never rolled). Jackalope, normal enemy (often in packs of 3, near the Dire Jackalope's warren), for a level 4-5 party: HP 250, AC 14, size 1, speed 8. Roll a d4: 1 Sabre Bite, 2 Antler Pounce, 3 Spine Flick, 4 Sabre Bite. HIT AND HOP: after each of its attacks it hops 2 squares away (never gives free attacks). Corner it against a wall or a tree, or ready an attack for when it lands, and it can't hop. GM applies it."
    }
  ],
  "Vanaheim: Werewolf Kin Alpha (mini-boss)": [
    {
      "name": "Raking Talons",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "Its light attack: its long arms rake one hero up to 2 squares away. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Gutting Swipe",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "Its heavy attack: an upward claw swipe at one adjacent hero. Attack roll. A parry still takes half. On a hit: damage, and a CON save against 10 + its attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. On a miss: nothing."
    },
    {
      "name": "Bone-Crack Howl",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage. It howls, its jaw cracking: every hero within 4 squares makes a WIS save against 10 + its attack bonus or is frightened of it until the end of their next turn. Every Werewolf Kin within 10 squares may move up to 4 squares at once (no free attacks) and has advantage on its next attack. Can't be dodged or parried."
    },
    {
      "name": "Throat Lunge",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "It lunges up to 3 squares (never gives free attacks) and bites at one hero's throat. Attack roll. Dodge only. On a hit: damage, and a CON save against 10 + its attack bonus or Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. On a miss: nothing."
    },
    {
      "name": "Hunt the Weak",
      "dice": "1d12",
      "range": 9,
      "target": "s",
      "text": "It runs up to 9 squares (never gives free attacks) to the hero with the lowest HP it can reach and rakes them: attack roll with advantage. Can be parried. On a miss: nothing. Keep your wounded close to the group."
    },
    {
      "name": "The Unfinished Change",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss of Kernunos's forest: the Werewolf Kin Alpha, leader of the pack, a man the forest's rot is forcing into a beast, for a level 5 party: HP 1,000, AC 15, size 2x2, speed 9. Roll a d6: 1 Raking Talons, 2 Gutting Swipe, 3 Bone-Crack Howl, 4 Throat Lunge, 5 Hunt the Weak, 6 Raking Talons. Werewolf Kin run with it. THE UNFINISHED CHANGE: when it first drops to 500 HP it convulses instead of acting (announce it: bones cracking, fur bursting through). If the party deals 100+ damage to it before its next turn, they break the change: it stays half-made, staggered (no reaction, attacks against it have advantage) until the end of its next turn, and the change never comes back. If not, it finishes changing: AC 17, size 3x3, and it rolls twice every turn for the rest of the fight. Burst it down when it convulses."
    }
  ],
  "Vanaheim: Werewolf Kin": [
    {
      "name": "Snapping Bite",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero. Can be parried. On a miss: nothing."
    },
    {
      "name": "Crippling Bite",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "It bites low at one adjacent hero's leg. Attack roll. Dodge only. On a hit: damage, and the hero's speed is halved until the end of their next turn (no running from the pack). On a miss: nothing."
    },
    {
      "name": "Flank Rake",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Its heavy attack: claws at one adjacent hero, with advantage if another Werewolf Kin or the Alpha is also next to that hero. A parry still takes half. On a miss: nothing."
    },
    {
      "name": "Run with the Pack",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Werewolf Kin, normal enemy (packs of 3, often with the Werewolf Kin Alpha), for a level 4-5 party: HP 260, AC 14, size 1, speed 9. Roll a d4: 1 Snapping Bite, 2 Crippling Bite, 3 Flank Rake, 4 Snapping Bite. RUN WITH THE PACK: while another Kin or the Alpha is within 3 squares of it, it has +2 to its attack rolls. When the Alpha dies, every Kin loses this and flees on its next turn (it runs away at full speed and leaves the fight). Fight back to back, split the pack, and kill the Alpha to break them. GM applies it."
    }
  ],
  "Vanaheim: Fleshgrafted Bailiff (cleaver, elite)": [
    {
      "name": "Falchion Chop",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero with the great rusty cleaver. Can be parried. On a miss: nothing."
    },
    {
      "name": "Shoulder Barge",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "It steps in and rams one hero within 2 squares with its armoured shoulder. Attack roll. Can be parried (beaten parry: no damage, no push). On a hit: damage, pushed 2 squares, and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing."
    },
    {
      "name": "Bailiff's Sentence",
      "dice": "3d8",
      "range": 1,
      "target": "s",
      "text": "Its heavy attack, the king's sentence: the cleaver falls on one adjacent hero who is prone or restrained. Attack roll with advantage. Can't be parried. If no adjacent hero is prone or restrained, it uses Falchion Chop instead. Get up before it raises the blade."
    },
    {
      "name": "Grafted Flesh",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of Cadmus's forgotten kingdom (Gravebound, the secret area in Kernunos's forest): a Fleshgrafted Bailiff (the cleaver, the executioner), a dead jailer still enforcing a king nobody remembers, its body patched with stolen flesh. For a level 5 party: HP 550, AC 16, size 2x2, speed 5, can't be knocked prone. Roll a d4: 1 Falchion Chop, 2 Shoulder Barge, 3 Bailiff's Sentence, 4 Falchion Chop. GRAFTED FLESH: at the start of each of its turns it heals 30 HP as the stitches pull its wounds shut, unless it took fire damage since its last turn (fire sears the grafts). Bring fire, or out-damage it. Comes back after an altar rest."
    }
  ],
  "Vanaheim: Fleshgrafted Bailiff (poleaxe, elite)": [
    {
      "name": "Halberd Chop",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "Its light attack: attack roll vs one hero up to 2 squares away with the poleaxe. Can be parried. On a miss: nothing."
    },
    {
      "name": "Bailiff's Hook",
      "dice": "1d10",
      "range": 3,
      "target": "s",
      "text": "It hooks one hero up to 3 squares away with the back of the poleaxe. Attack roll. Dodge only. On a hit: damage, dragged 2 squares toward it (no free attacks), and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing. No one leaves the king's court."
    },
    {
      "name": "Poleaxe Sweep",
      "dice": "2d10",
      "range": 2,
      "target": "a",
      "text": "Its heavy attack: a low sweep through every hero in front of it within 2 squares, one attack roll per hero. A parry still takes half. On a miss: nothing for that hero."
    },
    {
      "name": "Grafted Flesh",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of Cadmus's forgotten kingdom (Gravebound, the secret area in Kernunos's forest): a Fleshgrafted Bailiff (the poleaxe, the warden of the doors), a dead jailer still enforcing a king nobody remembers, its body patched with stolen flesh. For a level 5 party: HP 550, AC 16, size 2x2, speed 5, can't be knocked prone. Roll a d4: 1 Halberd Chop, 2 Bailiff's Hook, 3 Poleaxe Sweep, 4 Halberd Chop. GRAFTED FLESH: at the start of each of its turns it heals 30 HP as the stitches pull its wounds shut, unless it took fire damage since its last turn (fire sears the grafts). Bring fire, or out-damage it. Comes back after an altar rest."
    }
  ],
  "Vanaheim: Fleshgrafted Bailiff (flail, elite)": [
    {
      "name": "Flail Lash",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "Its light attack: the spiked iron bar on its chain lashes one hero up to 2 squares away. Attack roll. Dodge only (the chain wraps around a parry). On a miss: nothing."
    },
    {
      "name": "Chain Coil",
      "dice": "1d8",
      "range": 3,
      "target": "s",
      "text": "It whips the chain around one hero up to 3 squares away. Attack roll. Dodge only. On a hit: damage and bound (restrained) until they pass a STR check against 10 + its attack bonus (an action); while it holds a hero it can't use Whirling Flail. On a miss: nothing."
    },
    {
      "name": "Whirling Flail",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "No attack roll: it whirls the flail around itself. Every hero within 2 squares makes a DEX save against 10 + its attack bonus: fail, full damage; success, half. Dodge only. If it's holding a hero with Chain Coil, it uses Flail Lash instead."
    },
    {
      "name": "Grafted Flesh",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of Cadmus's forgotten kingdom (Gravebound, the secret area in Kernunos's forest): a Fleshgrafted Bailiff (the flail, the sack-hooded gaoler), a dead jailer still enforcing a king nobody remembers, its body patched with stolen flesh. For a level 5 party: HP 550, AC 16, size 2x2, speed 5, can't be knocked prone. Roll a d4: 1 Flail Lash, 2 Chain Coil, 3 Whirling Flail, 4 Flail Lash. GRAFTED FLESH: at the start of each of its turns it heals 30 HP as the stitches pull its wounds shut, unless it took fire damage since its last turn (fire sears the grafts). Bring fire, or out-damage it. Comes back after an altar rest."
    }
  ],
  "Vanaheim: Fleshgrafted Bailiff (mace, elite)": [
    {
      "name": "Mace Blow",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero with the flanged mace. Can be parried. On a miss: nothing."
    },
    {
      "name": "Grafted Grasp",
      "dice": "1d8",
      "range": 2,
      "target": "s",
      "text": "Its stolen, too-long hand grabs one hero up to 2 squares away. Attack roll. Dodge only. On a hit: damage, pulled next to it and held (restrained) until they pass a STR check against 10 + its attack bonus (an action) or someone deals 50 damage to the arm (AC 13). One hero held at a time. On a miss: nothing."
    },
    {
      "name": "Beat into Submission",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "Its heavy attack: it beats the hero it holds with the mace. Attack roll with advantage. Can't be parried. If it isn't holding anyone, it uses Mace Blow instead. Free your friend from the grasp before this lands."
    },
    {
      "name": "Wailing Helm",
      "dice": "0",
      "range": 3,
      "target": "a",
      "text": "No damage. The face fused inside its helm screams. Every hero within 3 squares makes a WIS save against 10 + its attack bonus or is frightened of it until the end of their next turn (can't move closer to it). Can't be dodged or parried."
    },
    {
      "name": "Grafted Flesh",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of Cadmus's forgotten kingdom (Gravebound, the secret area in Kernunos's forest): a Fleshgrafted Bailiff (the mace, the one with the screaming face), a dead jailer still enforcing a king nobody remembers, its body patched with stolen flesh. For a level 5 party: HP 550, AC 16, size 2x2, speed 5, can't be knocked prone. Roll a d4: 1 Mace Blow, 2 Grafted Grasp, 3 Beat into Submission, 4 Wailing Helm. GRAFTED FLESH: at the start of each of its turns it heals 30 HP as the stitches pull its wounds shut, unless it took fire damage since its last turn (fire sears the grafts). Bring fire, or out-damage it. Comes back after an altar rest."
    }
  ],
  "Vanaheim: Fleshgrafted Warden (sickle, elite)": [
    {
      "name": "Sickle Hand",
      "dice": "1d10",
      "range": 3,
      "target": "s",
      "text": "Its light attack: the huge raised hand brings the sickle down on one hero up to 3 squares away. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Harvest of Limbs",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "Its heavy attack: the sickle sweeps through every hero in front of it within 2 squares, one attack roll per hero, while its other arms flail. A parry still takes half. On a miss: nothing for that hero."
    },
    {
      "name": "Clutching Arms",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Its many small arms grab one adjacent hero. Attack roll. Dodge only. On a hit: damage and held (restrained) until they pass a STR check against 10 + its attack bonus (an action). While a hero is held, its Sickle Hand against that hero has advantage. On a miss: nothing."
    },
    {
      "name": "Many Hands",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of Cadmus's forgotten kingdom (Gravebound): a Fleshgrafted Warden (the sickle), dead courtiers sewn into one robed body, still guarding the king's halls. For a level 5 party: HP 650, AC 15, size 2x2, speed 4, can't be knocked prone. MANY HANDS: it rolls the d4 TWICE each turn and does both (one after the other): 1 Sickle Hand, 2 Harvest of Limbs, 3 Clutching Arms, 4 Sickle Hand. The first time it takes 150+ damage from a single hit, or any fire damage, a cluster of its arms tears off or burns away: from then on it rolls only once per turn. Hit it hard or burn it early. Comes back after an altar rest."
    }
  ],
  "Vanaheim: Fleshgrafted Warden (great claws, elite)": [
    {
      "name": "Great Claw",
      "dice": "1d10",
      "range": 3,
      "target": "s",
      "text": "Its light attack: one enormous many-fingered hand rakes one hero up to 3 squares away. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Closing Hands",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Its heavy attack: both great hands close on one hero up to 2 squares away. Attack roll. Dodge only. On a hit: damage and crushed (restrained) until the end of their next turn. On a miss: nothing."
    },
    {
      "name": "Sweep of Claws",
      "dice": "1d10",
      "range": 3,
      "target": "a",
      "text": "No attack roll: the great hands sweep low around it. Every hero within 3 squares makes a DEX save against 10 + its attack bonus: fail, full damage and knocked prone; success, half. Dodge only."
    },
    {
      "name": "Many Hands",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of Cadmus's forgotten kingdom (Gravebound): a Fleshgrafted Warden (the crowned one with the great claws), dead courtiers sewn into one robed body, still guarding the king's halls. For a level 5 party: HP 650, AC 15, size 2x2, speed 4, can't be knocked prone. MANY HANDS: it rolls the d4 TWICE each turn and does both (one after the other): 1 Great Claw, 2 Closing Hands, 3 Sweep of Claws, 4 Great Claw. The first time it takes 150+ damage from a single hit, or any fire damage, a cluster of its arms tears off or burns away: from then on it rolls only once per turn. Hit it hard or burn it early. Comes back after an altar rest."
    }
  ],
  "Vanaheim: Fleshgrafted Warden (sceptre, elite)": [
    {
      "name": "Sceptre Strike",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: the gold sceptre strikes one hero up to 2 squares away. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Fist of Many",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Its heavy attack: the fist of fused fingers smashes one adjacent hero. Attack roll. A parry still takes half. On a hit: damage, pushed 3 squares, and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing."
    },
    {
      "name": "Royal Decree",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage. It bangs the sceptre and shouts the dead king's decree. Every hero within 4 squares chooses: kneel (drop prone, no damage) or defy it with a WIS save against 10 + its attack bonus: fail, knocked prone and frightened of it until the end of their next turn; success, nothing. Can't be dodged or parried. (Cadmus himself demands the same.)"
    },
    {
      "name": "Many Hands",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of Cadmus's forgotten kingdom (Gravebound): a Fleshgrafted Warden (the herald with the sceptre), dead courtiers sewn into one robed body, still guarding the king's halls. For a level 5 party: HP 650, AC 15, size 2x2, speed 4, can't be knocked prone. MANY HANDS: it rolls the d4 TWICE each turn and does both (one after the other): 1 Sceptre Strike, 2 Fist of Many, 3 Royal Decree, 4 Sceptre Strike. The first time it takes 150+ damage from a single hit, or any fire damage, a cluster of its arms tears off or burns away: from then on it rolls only once per turn. Hit it hard or burn it early. Comes back after an altar rest."
    }
  ],
  "Vanaheim: Fleshgrafted Warden (banner, elite)": [
    {
      "name": "Banner Spike",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: the spiked banner pole thrusts at one hero up to 2 squares away. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Rally the Court",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. It raises the king's banner: every other Gravebound creature within 6 squares heals 30 HP and has advantage on its next attack. If it's alone, it uses Banner Spike instead. Kill the standard-bearer first."
    },
    {
      "name": "Reaching Mass",
      "dice": "1d8",
      "range": 2,
      "target": "a",
      "text": "The writhing mass of arms on its side snatches at up to 2 heroes within 2 squares. Each makes a STR save against 10 + its attack bonus: fail, the damage and pulled next to it and held (restrained) until the end of their next turn; success, nothing. Dodge only."
    },
    {
      "name": "Many Hands",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Elite of Cadmus's forgotten kingdom (Gravebound): a Fleshgrafted Warden (the standard-bearer with the banner), dead courtiers sewn into one robed body, still guarding the king's halls. For a level 5 party: HP 650, AC 15, size 2x2, speed 4, can't be knocked prone. MANY HANDS: it rolls the d4 TWICE each turn and does both (one after the other): 1 Banner Spike, 2 Rally the Court, 3 Reaching Mass, 4 Banner Spike. The first time it takes 150+ damage from a single hit, or any fire damage, a cluster of its arms tears off or burns away: from then on it rolls only once per turn. Hit it hard or burn it early. Comes back after an altar rest."
    }
  ],
  "Vanaheim: Gravebound Reverend (mitre)": [
    {
      "name": "Staff Smite",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: the eye-topped staff smites one hero up to 2 squares away. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Eye of the Throne",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "No damage. The carved eye on its staff opens and marks one hero it can see within 8 squares: until the start of its next turn, every Gravebound creature has advantage on attacks against that hero. Breaking line of sight before it acts again doesn't help; killing it ends the mark at once."
    },
    {
      "name": "Deathly Glare",
      "dice": "2d8",
      "range": 8,
      "target": "s",
      "text": "Its empty sockets blaze at one hero up to 8 squares away. No attack roll: WIS save against 10 + its attack bonus, half damage on a success. Can't be dodged or parried (it's a curse)."
    },
    {
      "name": "Last Rites",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "Passive, no action (never rolled). Gravebound Reverend (the mitre and eye staff), a skeletal priest of Cadmus's forgotten court, normal enemy for a level 5 party: HP 240, AC 13, speed 5, size 1. Roll a d4: 1 Staff Smite, 2 Eye of the Throne, 3 Deathly Glare, 4 Staff Smite. LAST RITES: once per fight, at the start of its turn, if a Gravebound creature (Bailiff, Warden or another Reverend) died within 6 squares of it since its last turn, it kneels and raises it with half its HP instead of rolling. Kill the priests first, or burn the bodies (30+ fire on a corpse stops it rising). Comes back after an altar rest. GM applies it."
    }
  ],
  "Vanaheim: Gravebound Reverend (censer)": [
    {
      "name": "Ritual Dagger",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero with the long ritual dagger. Can be parried. On a miss: nothing."
    },
    {
      "name": "Censer Smoke",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. Its censer fills a 3x3 area up to 6 squares away with grave incense for 2 rounds (mark it). Heroes inside are lightly blinded (disadvantage on ranged attacks and spells from or into it); Gravebound creatures that start their turn inside heal 20 HP. A strong wind spell or 30+ fire clears it."
    },
    {
      "name": "Thurible Swing",
      "dice": "1d8",
      "range": 2,
      "target": "a",
      "text": "It swings the heavy censer on its rope through every hero within 2 squares, one attack roll per hero. Can be parried. On a hit: damage and pushed 1 square. On a miss: nothing for that hero."
    },
    {
      "name": "Last Rites",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "Passive, no action (never rolled). Gravebound Reverend (the censer and dagger), a skeletal priest of Cadmus's forgotten court, normal enemy for a level 5 party: HP 220, AC 13, speed 6, size 1. Roll a d4: 1 Ritual Dagger, 2 Censer Smoke, 3 Thurible Swing, 4 Ritual Dagger. LAST RITES: once per fight, at the start of its turn, if a Gravebound creature (Bailiff, Warden or another Reverend) died within 6 squares of it since its last turn, it kneels and raises it with half its HP instead of rolling. Kill the priests first, or burn the bodies (30+ fire on a corpse stops it rising). Comes back after an altar rest. GM applies it."
    }
  ],
  "Vanaheim: Gravebound Reverend (chalice)": [
    {
      "name": "Grave Claws",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: the thin extra arms under its robe claw one adjacent hero. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Black Litany",
      "dice": "1d8",
      "range": 4,
      "target": "a",
      "text": "It reads from its book. Every hero within 4 squares makes a WIS save against 10 + its attack bonus: fail, the damage and disadvantage on attacks until the end of their next turn; success, nothing. Can't be dodged or parried. Interrupt it: a hero who hits it with a melee attack before its next turn makes it lose its place (its next roll is Grave Claws)."
    },
    {
      "name": "Communion of Flesh",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. It drinks from the chalice: it and one Gravebound ally within 6 squares each heal 60 HP. If it is already at full HP and alone, it uses Black Litany instead."
    },
    {
      "name": "Last Rites",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "Passive, no action (never rolled). Gravebound Reverend (the book and chalice), a skeletal priest of Cadmus's forgotten court, normal enemy for a level 5 party: HP 220, AC 13, speed 5, size 1. Roll a d4: 1 Grave Claws, 2 Black Litany, 3 Communion of Flesh, 4 Grave Claws. LAST RITES: once per fight, at the start of its turn, if a Gravebound creature (Bailiff, Warden or another Reverend) died within 6 squares of it since its last turn, it kneels and raises it with half its HP instead of rolling. Kill the priests first, or burn the bodies (30+ fire on a corpse stops it rising). Comes back after an altar rest. GM applies it."
    }
  ],
  "Vanaheim: Gravebound Reverend (iron mask)": [
    {
      "name": "Skull Mace",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: the skull-topped mace-staff crushes down on one adjacent hero. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Grave Command",
      "dice": "0",
      "range": 8,
      "target": "a",
      "text": "No damage. It points its staff and commands the dead: one Gravebound ally within 8 squares immediately makes its light attack against a hero of the Reverend's choice (moving up to 2 squares first if needed, never giving free attacks). If no ally is in range, it uses Bone Lock instead."
    },
    {
      "name": "Bone Lock",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. Its clawed hand clenches and one hero up to 6 squares away feels their bones seize: STR save against 10 + its attack bonus or restrained until the end of their next turn. Can't be dodged or parried (it's a curse). An ally adjacent to the hero can shake them loose (an action)."
    },
    {
      "name": "Last Rites",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "Passive, no action (never rolled). Gravebound Reverend (the iron mask and skull mace), a skeletal priest of Cadmus's forgotten court, normal enemy for a level 5 party: HP 250, AC 14, speed 5, size 1. Roll a d4: 1 Skull Mace, 2 Grave Command, 3 Bone Lock, 4 Skull Mace. LAST RITES: once per fight, at the start of its turn, if a Gravebound creature (Bailiff, Warden or another Reverend) died within 6 squares of it since its last turn, it kneels and raises it with half its HP instead of rolling. Kill the priests first, or burn the bodies (30+ fire on a corpse stops it rising). Comes back after an altar rest. GM applies it."
    }
  ],
  "Vanaheim: Gravebound Watchman (notched sword)": [
    {
      "name": "Notched Sword",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero with the long notched sword, with advantage if it is holding that hero. Can be parried. On a miss: nothing."
    },
    {
      "name": "Dead Man's Grip",
      "dice": "1d6",
      "range": 1,
      "target": "s",
      "text": "Its free hand clamps onto one adjacent hero. Attack roll. Dodge only. On a hit: damage and held (restrained) until they pass a STR check against 10 + its attack bonus (an action). On a miss: nothing."
    },
    {
      "name": "Still on Watch",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Gravebound Watchman (the notched sword), a dead soldier of Cadmus's forgotten kingdom (Cadmus's Call the Guard raises these), normal enemy for a level 5 party: HP 200, AC 14, size 1, speed 5. Roll a d4: 1 Notched Sword, 2 Dead Man's Grip, 3 Notched Sword, 4 Notched Sword. STILL ON WATCH: the first time it drops to 0 HP, roll a d6: on 4-6 it drags itself back up at the start of its next turn with 50 HP. It stays down for good if the killing blow was fire or a critical hit. Comes back after an altar rest. GM applies it."
    }
  ],
  "Vanaheim: Gravebound Watchman (pike)": [
    {
      "name": "Serrated Pike",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: attack roll vs one hero up to 2 squares away with the serrated pike. Can be parried. On a miss: nothing."
    },
    {
      "name": "Pike Wall",
      "dice": "1d10",
      "range": 2,
      "target": "a",
      "text": "It braces the pike. Until the start of its next turn, the first hero who moves into a square within 2 of it takes a pike thrust (its attack roll, the damage; can be parried) and stops moving. Several pike Watchmen side by side make a corridor deadly: go around, or come at them from range."
    },
    {
      "name": "Still on Watch",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Gravebound Watchman (the pike), a dead soldier of Cadmus's forgotten kingdom (Cadmus's Call the Guard raises these), normal enemy for a level 5 party: HP 200, AC 14, size 1, speed 5. Roll a d4: 1 Serrated Pike, 2 Pike Wall, 3 Serrated Pike, 4 Serrated Pike. STILL ON WATCH: the first time it drops to 0 HP, roll a d6: on 4-6 it drags itself back up at the start of its next turn with 50 HP. It stays down for good if the killing blow was fire or a critical hit. Comes back after an altar rest. GM applies it."
    }
  ],
  "Vanaheim: Gravebound Watchman (sword and buckler)": [
    {
      "name": "Rusted Blade",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: the rusty sword comes down from overhead on one adjacent hero. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Buckler Shove",
      "dice": "1d6",
      "range": 1,
      "target": "s",
      "text": "It shoves one adjacent hero with its small round shield. Attack roll. Can be parried (beaten parry: no damage, no push). On a hit: damage, pushed 1 square, and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing. It also has +1 AC against ranged attacks (the buckler; GM applies it)."
    },
    {
      "name": "Still on Watch",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Gravebound Watchman (the sword and buckler), a dead soldier of Cadmus's forgotten kingdom (Cadmus's Call the Guard raises these), normal enemy for a level 5 party: HP 200, AC 14, size 1, speed 5. Roll a d4: 1 Rusted Blade, 2 Buckler Shove, 3 Rusted Blade, 4 Rusted Blade. STILL ON WATCH: the first time it drops to 0 HP, roll a d6: on 4-6 it drags itself back up at the start of its next turn with 50 HP. It stays down for good if the killing blow was fire or a critical hit. Comes back after an altar rest. GM applies it."
    }
  ],
  "Vanaheim: Gravebound Watchman (sword and axe)": [
    {
      "name": "Hack and Slash",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Its light attack: a sword cut and an axe chop at one adjacent hero, each with its own attack roll and damage. Can be parried (one parry per hit). On a miss: nothing for that hit."
    },
    {
      "name": "Overhand Cleave",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Its heavy attack: the long axe comes down overhand on one adjacent hero. Attack roll. A parry still takes half. On a miss: nothing."
    },
    {
      "name": "Still on Watch",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Gravebound Watchman (the sword and axe), a dead soldier of Cadmus's forgotten kingdom (Cadmus's Call the Guard raises these), normal enemy for a level 5 party: HP 200, AC 14, size 1, speed 5. Roll a d4: 1 Hack and Slash, 2 Overhand Cleave, 3 Hack and Slash, 4 Hack and Slash. STILL ON WATCH: the first time it drops to 0 HP, roll a d6: on 4-6 it drags itself back up at the start of its next turn with 50 HP. It stays down for good if the killing blow was fire or a critical hit. Comes back after an altar rest. GM applies it."
    }
  ],
  "Jotunheim: Harpy Margravine (mini-boss)": [
    {
      "name": "Taloned Caress",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "Her light attack: attack roll vs one hero up to 2 squares away, a lazy rake of her long clawed fingers. Can be parried. On a miss: nothing."
    },
    {
      "name": "Halo Bolt",
      "dice": "3d8",
      "range": 8,
      "target": "s",
      "text": "The stolen halo on her crown flares and golden lightning leaps to one hero she can see within 8 squares. No attack roll: DEX save against 10 + her attack bonus for half. Dodge only, can't be parried. A hero who takes any damage is Stormmarked. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    },
    {
      "name": "Wingstorm",
      "dice": "2d8",
      "range": 4,
      "target": "a",
      "text": "Her great wings beat a gale in a 4-square cone. No attack roll: each hero inside makes a STR save against 10 + her attack bonus: fail, full damage, pushed 3 squares away and knocked prone (pushed off a cliff edge = fall damage); success, half damage and no push. Can't be parried or dodged, only resisted."
    },
    {
      "name": "Hatching Cry",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "No damage. She shrieks over her clutch: one of her eggs cracks and a Hatchling climbs out on a free square next to it (Harpy Hatchling set); it acts right after her from next round. If no eggs are left, she uses Mother's Plunge instead."
    },
    {
      "name": "Siren of the Peaks",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage, no attack roll. She sings a lilting harpy song: every hero within 6 squares makes a WIS save against 10 + her attack bonus or, on their next turn, spends their whole movement walking straight toward her (they can still act after). A hero who covers their ears (no action) succeeds automatically but has disadvantage on attacks until their next turn. Can't be dodged or parried."
    },
    {
      "name": "Crown of the Storm",
      "dice": "3d8",
      "range": 20,
      "target": "a",
      "text": "Telegraphed: she lifts her head and the halo gathers the storm (announce it). At the start of her next turn golden lightning falls on every hero who is Stormmarked at that moment: the damage, no save, and they are Thunderstruck. A hero who grounded themselves before it falls is safe; if no one is Stormmarked, it fizzles. Can't be dodged or parried. Fizzles if she is stunned first. Never twice in a row (roll again). STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    },
    {
      "name": "Mother's Plunge",
      "dice": "3d10",
      "range": 8,
      "target": "s",
      "text": "Only once she has left the nest. She takes wing and drops on one hero within 8 squares: attack roll. On a hit: damage, knocked prone and pinned under her talons (restrained) until the end of her next turn or until they break free (STR check against 10 + her attack bonus, an action). Dodge only (too heavy to parry). On a miss: she lands next to them anyway."
    },
    {
      "name": "The Margravine's Clutch",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss of the Harpy Brood in the giants' mountains of the Sky, for a level 6 party of 4: HP 1,300, AC 16, size 2x2, attack +7. When the gods left their city in the sky, the harpies stripped the empty temples; the Margravine pulled a god's halo from a fallen statue and rules the mountain border as if she were divine. The halo draws the Nameless King's golden lightning, and she has learned to aim it. ON THE NEST (start of the fight): she lies on her nest of dead roots, speed 0, can't be pushed, pulled or knocked prone. 4 eggs lie around her (mark them; AC 10, 60 HP each; any hero can attack one). Roll a d6: 1 Taloned Caress, 2 Halo Bolt, 3 Wingstorm, 4 Hatching Cry, 5 Siren of the Peaks, 6 Crown of the Storm. HATCH OR SMASH: each egg the heroes break makes her scream: her next attack has advantage. When the last egg is gone (broken or hatched) she rises off the nest: she flies, speed 8, and 4 becomes Mother's Plunge. Smash the eggs and face her in the air sooner, or leave them and fight the brood. HATCHLINGS: use the Harpy Hatchling set (HP 90, AC 12, size 1, walks 5; Feed Me calls her down on whoever ignores them). Hatchlings come back after an altar rest; she stays dead."
    }
  ],
  "Jotunheim: The Wailing Matron (guardian)": [
    {
      "name": "Nest Talons",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Her light attack: attack roll vs one adjacent hero with the talons gripping the nest. Can be parried. On a miss: nothing."
    },
    {
      "name": "Serpent Lunge",
      "dice": "2d10",
      "range": 5,
      "target": "s",
      "text": "Her heavy attack: the head shoots out on its long neck and bites one hero up to 5 squares away. Attack roll. A parry still takes half. On a miss: nothing, but the head is left out there. THE STRETCHED NECK: her neck now lies stretched in a straight line from her to the head until the start of her next turn (mark it). Any hero next to that line can attack the neck (her AC): each hit on it deals +2d6. If the heroes deal 200 or more to the neck in one round, she is staggered: on her next turn she only pulls her head back (no roll)."
    },
    {
      "name": "Wailing Head",
      "dice": "2d8",
      "range": 4,
      "target": "a",
      "text": "The head swings out and wails in a 4-square cone. No attack roll: each hero inside makes a CON save against 10 + her attack bonus: fail, full damage, deafened and disadvantage on their next attack roll; success, half damage. Dodge only (it's sound; can't be parried). THE STRETCHED NECK: her neck now lies stretched in a straight line from her to the head until the start of her next turn (mark it). Any hero next to that line can attack the neck (her AC): each hit on it deals +2d6. If the heroes deal 200 or more to the neck in one round, she is staggered: on her next turn she only pulls her head back (no roll)."
    },
    {
      "name": "Bell Crown",
      "dice": "2d8",
      "range": 6,
      "target": "s",
      "text": "The bronze plaques of her temple crown rattle and golden lightning leaps to one hero within 6 squares: DEX save against 10 + her attack bonus for half. Then it jumps to the nearest other hero within 3 squares of the first: half the damage, same save. Dodge only, can't be parried. Every hero who takes damage is Stormmarked. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    },
    {
      "name": "The Brood Takes Wing",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "No damage. Two Hatchlings take off from the roots of her nest and land on free squares within 4 squares of her (Harpy Hatchling set); they act right after her from next round. Never more than 4 Hatchlings at once: if the brood is full, she uses Bell Crown instead."
    },
    {
      "name": "Rookery Gale",
      "dice": "3d8",
      "range": 3,
      "target": "a",
      "text": "Her huge wings snap open: every hero within 3 squares of her takes the damage. STR save against 10 + her attack bonus: fail, full damage, pushed 3 squares away and knocked prone (pushed off the summit's edge = fall damage); success, half damage and no push. Can't be parried or dodged, only resisted. Never twice in a row (roll again)."
    },
    {
      "name": "The Stretched Neck",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Guardian of the Harpy Brood's rookery on the summit of a giant's mountain in the Sky, for a level 6-7 party of 4: HP 1,800, AC 17, size 3x3, attack +7, speed 0 (she clings to her nest; can't be pushed, pulled or knocked prone). She is the Wailing Matron, the oldest harpy and the Margravine's mother: she watched the gods leave, and her neck grew long from centuries of straining toward their empty city in the clouds. She wears a priestess's crown from its temple and screams names nobody remembers. Roll a d6: 1 Nest Talons, 2 Serpent Lunge, 3 Wailing Head, 4 Bell Crown, 5 The Brood Takes Wing, 6 Rookery Gale. THE STRETCHED NECK: her neck now lies stretched in a straight line from her to the head until the start of her next turn (mark it). Any hero next to that line can attack the neck (her AC): each hit on it deals +2d6. If the heroes deal 200 or more to the neck in one round, she is staggered: on her next turn she only pulls her head back (no roll). Bait the head, then cut the neck. At 900 HP she tears free of the nest and takes wing: speed 6 (flies), and Serpent Lunge reaches 6 squares. HATCHLINGS: use the Harpy Hatchling set (HP 90, AC 12, size 1, walks 5; Feed Me calls her down on whoever ignores them). Hatchlings come back after an altar rest; she stays dead."
    }
  ],
  "Jotunheim: Brood Harpy": [
    {
      "name": "Hooked Talons",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero with its hooked talons. Can be parried. On a miss: nothing."
    },
    {
      "name": "Stoop",
      "dice": "2d8",
      "range": 8,
      "target": "s",
      "text": "Its heavy attack, only from aloft: it folds its wings and drops on one hero within 8 squares, landing next to them. Attack roll. Dodge only (too fast to parry). On a hit: damage and a STR save against 10 + its attack bonus or knocked prone. On a miss: it lands next to them anyway."
    },
    {
      "name": "Snatch and Drop",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "It seizes one adjacent size-1 hero: attack roll. Dodge only. On a hit: damage and a STR save against 10 + its attack bonus or it carries them up to 3 squares and drops them: 1d8 fall damage more and they land prone. Dropped over a cliff edge = a real fall (GM). A hero who pinned its wing can't be snatched. On a miss: nothing."
    },
    {
      "name": "Carrion Beak",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "It drives its long vulture beak into one adjacent prone hero: attack roll with advantage. Can't be parried. If no adjacent hero is prone, it uses Hooked Talons instead. Get up before it feeds."
    },
    {
      "name": "Bone Toss",
      "dice": "2d8",
      "range": 6,
      "target": "s",
      "text": "It hurls its long bone at one hero within 6 squares (it can throw from aloft). Attack roll. Can be parried (a beaten parry knocks it aside: no damage). On a hit: damage. Hit or miss, the bone lands on the target's square: mark it. Until the harpy gets it back it has no bone, and a 5 on its d6 becomes Hooked Talons. To get it back it must spend its next turn swooping onto that square (it lands there, no attack). A hero who ends their move on the bone's square can pick it up or kick it off the edge (no action): then it's gone for the fight. Take the bone and it's one throw only."
    },
    {
      "name": "Storm Bell",
      "dice": "2d8",
      "range": 6,
      "target": "s",
      "text": "It rings the small temple bell it stole from the sky city, and golden lightning answers, striking one hero within 6 squares. No attack roll: DEX save against 10 + its attack bonus for half. Dodge only, can't be parried. A hero who takes damage is Stormmarked. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    },
    {
      "name": "Aloft",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Brood Harpy, normal enemy of the Sky (the Margravine's brood, starved scavengers of the gods' empty city in the sky; groups of 2-4), for a level 6 party of 4: HP 280, AC 15, speed 10, size 1, flies. Roll a d6: 1 Hooked Talons, 2 Stoop, 3 Snatch and Drop, 4 Carrion Beak, 5 Bone Toss, 6 Storm Bell. ALOFT: at the start of each of its turns it takes off; while aloft only ranged attacks, spells and reach weapons can hit it. It lands next to its target to attack and stays landed (normal target) until its next turn. PIN THE WING: a hero next to a landed harpy can grab a wing (an action, STR check against 10 + its attack bonus): it can't take off on its next turn. Ground them, then kill them. Its three sculpted poses are the same enemy; each one carries a long bone and a stolen temple bell. Comes back after an altar rest. GM applies it."
    }
  ],
  "Jotunheim: Harpy Hatchling": [
    {
      "name": "Peck",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "Its attack: attack roll vs one adjacent hero with its small hooked beak. Can be parried. On a miss: nothing."
    },
    {
      "name": "Gullet Bite",
      "dice": "2d6",
      "range": 1,
      "target": "s",
      "text": "It gapes impossibly wide and bites one adjacent prone hero: attack roll with advantage. Can't be parried. If no adjacent hero is prone, it uses Peck instead."
    },
    {
      "name": "Feed Me",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive. Harpy Hatchling, an add of the Sky (it hatches from the Margravine's eggs and takes off from the Wailing Matron's nest; its tall pose is the same chick), for a level 6 party of 4: HP 90, AC 12, size 1, speed 5 (it can't fly yet: its wings are still wrapped), attack +7. Roll a d4: 1 Peck, 2 Peck, 3 Gullet Bite, 4 Peck. FEED ME: if it starts its turn with no hero next to it, it shrieks instead of rolling: the nearest adult (a Brood Harpy, the Margravine or the Matron) at once makes a free Stoop or Hooked Talons (Taloned Caress for the Margravine, Serpent Lunge for the Matron) at the hero closest to the chick, no movement needed. Stay on them or kill them fast; leaving them alone calls the adults down. Comes back after an altar rest. GM applies it."
    }
  ],
  "Jotunheim: Vilefang Basilisk (guardian)": [
    {
      "name": "Vilefang Bite",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Its heavy bite: attack roll vs one hero up to 2 squares away. A parry still takes half. On a hit: damage and a CON save against 10 + its attack bonus or Poisoned (its gold-black venom): disadvantage on attack rolls until the end of their second turn; an ally's action or any antidote ends it. On a miss: nothing."
    },
    {
      "name": "Tail Lash",
      "dice": "2d8",
      "range": 3,
      "target": "a",
      "text": "No attack roll: its spined tail sweeps every hero within 3 squares of it. DEX save against 10 + its attack bonus: fail, full damage and knocked prone; success, half damage. Dodge only (too heavy to parry)."
    },
    {
      "name": "Hood Flare",
      "dice": "0",
      "range": 8,
      "target": "a",
      "text": "No damage. Its hood snaps open and drinks the storm: every Stormmarked hero within 8 squares loses Stormmarked at once, and it gains 1 Charge for each (max 3). If no hero within 8 squares is Stormmarked, it uses Gilded Spit instead. Ground yourselves and it goes hungry. CHARGE (track it, 0-3): Hood Flare gives it 1 Charge per Stormmarked hero it drinks from; at 950 HP or less it also gains 1 Charge at the end of every round. At 3 Charges, its next turn is always Stormfang Breath (no roll). STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    },
    {
      "name": "Crushing Coil",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "It throws a coil around one adjacent hero: attack roll. Dodge only. On a hit: damage, and the hero is restrained and takes 2d8 again at the start of each of their turns until they break free (STR check against 10 + its attack bonus, an action) or it takes 200 damage in one round. Only one hero at a time: with someone already coiled, it uses Vilefang Bite instead. On a miss: nothing."
    },
    {
      "name": "Gilded Spit",
      "dice": "3d6",
      "range": 6,
      "target": "a",
      "text": "No attack roll: it spits a 6-square line of gold-flecked black venom. Each hero in the line makes a DEX save against 10 + its attack bonus: fail, full damage and Poisoned (its gold-black venom): disadvantage on attack rolls until the end of their second turn; an ally's action or any antidote ends it. Success: half damage. Dodge only, can't be parried."
    },
    {
      "name": "Stormfang Breath",
      "dice": "6d10",
      "range": 8,
      "target": "a",
      "text": "Telegraphed: its hood blazes gold the turn before (announce it and the 8-square line it faces). Next turn it breathes the eaten storm along that line: roll 2d10 per Charge it has (6d10 is the full 3 Charges), then its Charge drops to 0. DEX save against 10 + its attack bonus for half. Dodge only; leaving the line avoids it; can't be parried. Every hero who takes damage is Stormmarked. Fizzles (Charge kept) if it is stunned first. With 0 Charge it uses Hood Flare instead. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    },
    {
      "name": "Drinks the Storm",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Guardian of the Giants' Stair, the last climb to the gods' empty city in the Sky, for a level 6-7 party of 4: HP 1,900, AC 17, size 3x3, speed 6 (climbs walls and cliffs), attack +7, can't be knocked prone. An ancient serpent that crawled up the mountain to feed on the Nameless King's golden lightning: the gold in its venom is the storm it has eaten. Roll a d6: 1 Vilefang Bite, 2 Tail Lash, 3 Hood Flare, 4 Crushing Coil, 5 Gilded Spit, 6 Stormfang Breath. CHARGE (track it, 0-3): Hood Flare gives it 1 Charge per Stormmarked hero it drinks from; at 950 HP or less it also gains 1 Charge at the end of every round. At 3 Charges, its next turn is always Stormfang Breath (no roll). The whole fight is about the Stormmarked: ground yourselves before it flares, and dodge out of the line when its hood blazes. Stays dead."
    }
  ],
  "Jotunheim: Azerian Bishop (monstrance, elite)": [
    {
      "name": "Monstrance Strike",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: it swings the heavy gold sunburst monstrance at one adjacent hero. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "False Dawn",
      "dice": "2d6",
      "range": 3,
      "target": "a",
      "text": "The monstrance blazes with warm, false holy light in a 3-square cone. No attack roll: each hero inside makes a CON save against 10 + its attack bonus: fail, full damage and blinded until the end of their next turn (disadvantage on attacks, attacks on them have advantage); success, half damage. Dodge only."
    },
    {
      "name": "Gild the Faithful",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. Golden light flows over one hero within 6 squares: WIS save against 10 + its attack bonus or Gilded. Can't be dodged or parried. GILDED (Aldrich's gold that hides rot): the hero is coated in gold leaf. While Gilded they take only half of each hit; the GM secretly keeps the other half as hidden damage. At the end of their second turn after it was applied, the gold cracks: they take all the hidden damage at once, doubled, and Gilded ends. An ally can scrape the gold off (an action): the hidden damage is erased and Gilded ends. Fire does nothing to it. Gilded again while Gilded: the hidden damage keeps adding up and the timer restarts."
    },
    {
      "name": "Anoint the Choir",
      "dice": "3d8",
      "range": 6,
      "target": "s",
      "text": "No attack. It pours golden oil over one ally within 6 squares (a cultist, or Aldrich): that ally heals the dice x10 and has +2 AC until the Bishop's next turn. With no wounded ally, it uses Gild the Faithful instead."
    },
    {
      "name": "Blessing of Gold",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "Before the reveal only (not rolled). The Bishop offers one hero a blessing: a gold thumbprint on the forehead. A hero who accepts gains 50 temporary HP for their next fight and a secret GOLD MARK (GM tracks it; the players only feel blessed). In Aldrich's fight, Devour heals him the full damage it deals to a hero with a Gold Mark (not half). A Gold Mark is lost only if the hero scrapes it off with a blade (1d6 damage, x10) after noticing it; refusing a blessing triggers the reveal."
    },
    {
      "name": "The Congregation",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Azerian Bishop (monstrance), elite of the Congregation, Aldrich's cult in the golden palace above the rotting roots (his secret area in the Sky), for a level 7 party of 4: HP 600, AC 15, size 1, speed 5, attack +7. Roll a d4: 1 Monstrance Strike, 2 False Dawn, 3 Gild the Faithful, 4 Anoint the Choir. BEFORE THE REVEAL they are friendly hosts: they greet the party as pilgrims and offer the Blessing of Gold (never attack). THE REVEAL: the whole Congregation turns hostile when the party enters the choir hall, refuses a blessing, or scrapes the gold off one of the servants; from then on roll the d4. Its job is to keep the cult standing and gild the heroes: kill it first when Aldrich isn't in the fight. GILDED (Aldrich's gold that hides rot): the hero is coated in gold leaf. While Gilded they take only half of each hit; the GM secretly keeps the other half as hidden damage. At the end of their second turn after it was applied, the gold cracks: they take all the hidden damage at once, doubled, and Gilded ends. An ally can scrape the gold off (an action): the hidden damage is erased and Gilded ends. Fire does nothing to it. Gilded again while Gilded: the hidden damage keeps adding up and the timer restarts. Comes back after an altar rest."
    }
  ],
  "Jotunheim: Azerian Bishop (tome, elite)": [
    {
      "name": "Tome Bash",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: it slams the heavy gold-bound book into one adjacent hero. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Litany of Names",
      "dice": "2d8",
      "range": 4,
      "target": "a",
      "text": "It reads aloud the names of the gods Aldrich devoured: every hero within 4 squares makes a WIS save against 10 + its attack bonus: fail, full damage and Gilded; success, half damage. Can't be dodged or parried (it's sound). GILDED (Aldrich's gold that hides rot): the hero is coated in gold leaf. While Gilded they take only half of each hit; the GM secretly keeps the other half as hidden damage. At the end of their second turn after it was applied, the gold cracks: they take all the hidden damage at once, doubled, and Gilded ends. An ally can scrape the gold off (an action): the hidden damage is erased and Gilded ends. Fire does nothing to it. Gilded again while Gilded: the hidden damage keeps adding up and the timer restarts."
    },
    {
      "name": "Silencing Verse",
      "dice": "1d8",
      "range": 6,
      "target": "s",
      "text": "It reads one verse at one hero within 6 squares: WIS save against 10 + its attack bonus: fail, damage and silenced for 2 turns (no spells, no spoken or shouted abilities); success, nothing. Can't be dodged or parried."
    },
    {
      "name": "Lead the Hymn",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. It leads the choir: every cultist within 6 squares has +2 to hit until the Bishop's next turn, and the gold on every Gilded hero within 6 squares cracks one turn early (at the end of their next turn). If no hero is Gilded, it uses Litany of Names instead."
    },
    {
      "name": "Blessing of Gold",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "Before the reveal only (not rolled). The Bishop offers one hero a blessing: a gold thumbprint on the forehead. A hero who accepts gains 50 temporary HP for their next fight and a secret GOLD MARK (GM tracks it; the players only feel blessed). In Aldrich's fight, Devour heals him the full damage it deals to a hero with a Gold Mark (not half). A Gold Mark is lost only if the hero scrapes it off with a blade (1d6 damage, x10) after noticing it; refusing a blessing triggers the reveal."
    },
    {
      "name": "The Congregation",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Azerian Bishop (tome), elite of the Congregation, Aldrich's cult in the golden palace above the rotting roots (his secret area in the Sky), for a level 7 party of 4: HP 650, AC 15, size 1, speed 5, attack +7. Roll a d4: 1 Tome Bash, 2 Litany of Names, 3 Silencing Verse, 4 Lead the Hymn. BEFORE THE REVEAL they are friendly hosts: they greet the party as pilgrims and offer the Blessing of Gold (never attack). THE REVEAL: the whole Congregation turns hostile when the party enters the choir hall, refuses a blessing, or scrapes the gold off one of the servants; from then on roll the d4. Its job is to lead the hymn and make the gold crack sooner: kill it first when Aldrich is in the fight. GILDED (Aldrich's gold that hides rot): the hero is coated in gold leaf. While Gilded they take only half of each hit; the GM secretly keeps the other half as hidden damage. At the end of their second turn after it was applied, the gold cracks: they take all the hidden damage at once, doubled, and Gilded ends. An ally can scrape the gold off (an action): the hidden damage is erased and Gilded ends. Fire does nothing to it. Gilded again while Gilded: the hidden damage keeps adding up and the timer restarts. Comes back after an altar rest."
    }
  ],
  "Jotunheim: Choirmaster (conductor, mini-boss pair)": [
    {
      "name": "Crescendo",
      "dice": "2d8",
      "range": 3,
      "target": "a",
      "text": "It throws both arms up and the hymn peaks: every hero within 3 squares of its altar takes the damage. CON save against 10 + its attack bonus: fail, full damage and pushed 2 squares away; success, half damage. Can't be dodged or parried (it's sound)."
    },
    {
      "name": "Gilded Chorus",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. It leads the choir in a soft hymn and a golden haze settles: every hero within 6 squares makes a WIS save against 10 + its attack bonus or is Gilded. Can't be dodged or parried. GILDED (Aldrich's gold that hides rot): the hero is coated in gold leaf. While Gilded they take only half of each hit; the GM secretly keeps the other half as hidden damage. At the end of their second turn after it was applied, the gold cracks: they take all the hidden damage at once, doubled, and Gilded ends. An ally can scrape the gold off (an action): the hidden damage is erased and Gilded ends. Fire does nothing to it. Gilded again while Gilded: the hidden damage keeps adding up and the timer restarts."
    },
    {
      "name": "Conduct the Faithful",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "No damage. It conducts one cultist within 8 squares (a Bishop, or the other Choirmaster's next move): that cultist at once moves up to 3 squares (no free attacks against it) and makes its light attack; for the other Choirmaster, it rolls its d4 now. With no other cultist left, it uses Crescendo instead."
    },
    {
      "name": "Molten Wax",
      "dice": "2d6",
      "range": 4,
      "target": "a",
      "text": "The candles on its altar flare and spill a 4-square line of hot wax. No attack roll: each hero in the line makes a DEX save against 10 + its attack bonus: fail, full damage and stuck (speed 0) until the end of their next turn as the wax hardens; success, half damage. Dodge only, can't be parried. Fire, an ally's action or the hero's own action frees them."
    },
    {
      "name": "Snuff the Candles",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Choirmaster (conductor), one of the mini-boss pair of the Congregation's choir hall (Aldrich's golden palace, his secret area in the Sky), for a level 7 party of 4: HP 700, AC 14, size 2x2 (its candle altar), speed 0 (it never leaves its altar; can't be pushed, pulled or knocked prone), attack +7. Roll a d4: 1 Crescendo, 2 Gilded Chorus, 3 Conduct the Faithful, 4 Molten Wax. They once sang to the gods of the sky city; now they sing to Aldrich's roots, and their hymn is what keeps the gold over the rot. Friendly hosts until the Congregation's reveal (see the Azerian Bishop), then they fight alongside the Bishops. SNUFF THE CANDLES: when one Choirmaster dies, the other sings it back at the end of its own next turn, with 350 HP, from the candles on the fallen one's altar. A hero next to that altar can snuff the candles (an action): then it stays dead. Kill both in the same round, or snuff the candles. When both are dead, the gilding peels off the whole hall and the black roots show. GILDED (Aldrich's gold that hides rot): the hero is coated in gold leaf. While Gilded they take only half of each hit; the GM secretly keeps the other half as hidden damage. At the end of their second turn after it was applied, the gold cracks: they take all the hidden damage at once, doubled, and Gilded ends. An ally can scrape the gold off (an action): the hidden damage is erased and Gilded ends. Fire does nothing to it. Gilded again while Gilded: the hidden damage keeps adding up and the timer restarts. Stays dead once both fall."
    }
  ],
  "Jotunheim: Choirmaster (hymnal, mini-boss pair)": [
    {
      "name": "Hymnal Slam",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: it swings the heavy gold hymnal at one hero adjacent to its altar. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Requiem Verse",
      "dice": "2d8",
      "range": 8,
      "target": "s",
      "text": "It sings one mournful verse at one hero within 8 squares: WIS save against 10 + its attack bonus: fail, full damage and Gilded; success, half damage. Can't be dodged or parried (it's sound). GILDED (Aldrich's gold that hides rot): the hero is coated in gold leaf. While Gilded they take only half of each hit; the GM secretly keeps the other half as hidden damage. At the end of their second turn after it was applied, the gold cracks: they take all the hidden damage at once, doubled, and Gilded ends. An ally can scrape the gold off (an action): the hidden damage is erased and Gilded ends. Fire does nothing to it. Gilded again while Gilded: the hidden damage keeps adding up and the timer restarts."
    },
    {
      "name": "Swell the Gold",
      "dice": "2d6",
      "range": 8,
      "target": "a",
      "text": "No attack roll, no save: the hymn swells and the gold on every Gilded hero within 8 squares tightens: add the damage to each one's hidden damage (it comes due when their gold cracks). If no hero is Gilded, it uses Requiem Verse instead. Scrape the gold off before it swells."
    },
    {
      "name": "Molten Wax",
      "dice": "2d6",
      "range": 4,
      "target": "a",
      "text": "The candles on its altar flare and spill a 4-square line of hot wax. No attack roll: each hero in the line makes a DEX save against 10 + its attack bonus: fail, full damage and stuck (speed 0) until the end of their next turn as the wax hardens; success, half damage. Dodge only, can't be parried. Fire, an ally's action or the hero's own action frees them."
    },
    {
      "name": "Snuff the Candles",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Choirmaster (hymnal), one of the mini-boss pair of the Congregation's choir hall (Aldrich's golden palace, his secret area in the Sky), for a level 7 party of 4: HP 700, AC 14, size 2x2 (its candle altar), speed 0 (it never leaves its altar; can't be pushed, pulled or knocked prone), attack +7. Roll a d4: 1 Hymnal Slam, 2 Requiem Verse, 3 Swell the Gold, 4 Molten Wax. They once sang to the gods of the sky city; now they sing to Aldrich's roots, and their hymn is what keeps the gold over the rot. Friendly hosts until the Congregation's reveal (see the Azerian Bishop), then they fight alongside the Bishops. SNUFF THE CANDLES: when one Choirmaster dies, the other sings it back at the end of its own next turn, with 350 HP, from the candles on the fallen one's altar. A hero next to that altar can snuff the candles (an action): then it stays dead. Kill both in the same round, or snuff the candles. When both are dead, the gilding peels off the whole hall and the black roots show. GILDED (Aldrich's gold that hides rot): the hero is coated in gold leaf. While Gilded they take only half of each hit; the GM secretly keeps the other half as hidden damage. At the end of their second turn after it was applied, the gold cracks: they take all the hidden damage at once, doubled, and Gilded ends. An ally can scrape the gold off (an action): the hidden damage is erased and Gilded ends. Fire does nothing to it. Gilded again while Gilded: the hidden damage keeps adding up and the timer restarts. Stays dead once both fall."
    }
  ],
  "Jotunheim: Church Elder (staff and censer)": [
    {
      "name": "Sunstaff Strike",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: it swings the gold-sunburst staff at one adjacent hero. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Censer Chain",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "It whips the gold censer on its chain at one hero up to 2 squares away. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Incense of Gold",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage. The censer pours out a 3x3 cloud of golden incense centred up to 4 squares away (mark it) for 2 rounds. A hero who starts or ends their turn inside makes a WIS save against 10 + its attack bonus or is Gilded. Killing this Elder ends the cloud at once. Only one cloud per Elder: with one already out, it uses Censer Chain instead. GILDED (Aldrich's gold that hides rot): the hero is coated in gold leaf. While Gilded they take only half of each hit; the GM secretly keeps the other half as hidden damage. At the end of their second turn after it was applied, the gold cracks: they take all the hidden damage at once, doubled, and Gilded ends. An ally can scrape the gold off (an action): the hidden damage is erased and Gilded ends. Fire does nothing to it. Gilded again while Gilded: the hidden damage keeps adding up and the timer restarts."
    },
    {
      "name": "Elder of the Congregation",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Church Elder (staff and censer), normal enemy of the Congregation, Aldrich's cult in the golden palace (his secret area in the Sky; groups of 2-3, often with a Bishop), for a level 7 party of 4: HP 320, AC 13, size 1, speed 4, attack +7. Roll a d4: 1 Sunstaff Strike, 2 Censer Chain, 3 Incense of Gold, 4 Sunstaff Strike. Friendly, frail old hosts until the Congregation's reveal (see the Azerian Bishop). Its gimmick is the gold incense cloud: stay out of it, or kill the Elder to clear it. Comes back after an altar rest."
    }
  ],
  "Jotunheim: Church Elder (candle and bowl)": [
    {
      "name": "Candle Brand",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: it presses the lit candle into one adjacent hero. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Votive Flame",
      "dice": "2d6",
      "range": 6,
      "target": "s",
      "text": "The candle flame stretches into a bolt of fire at one hero within 6 squares. Attack roll. Dodge only. On a miss: nothing. (Fire does nothing to Gilded gold.)"
    },
    {
      "name": "Pass the Bowl",
      "dice": "2d8",
      "range": 6,
      "target": "s",
      "text": "No attack. It spends all its Tithe: one ally within 6 squares (a cultist, or Aldrich) heals 2d8 x10 for each Tithe spent (roll the dice once per Tithe). With no Tithe, it uses Votive Flame instead."
    },
    {
      "name": "Catch the Gold",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "Passive, no action (never rolled). Each time a hero scrapes the gold off anyone (Gilded heroes, servants) within 4 squares of this Elder, it catches the falling flakes in its alms bowl: +1 Tithe (no limit; Pass the Bowl spends them). Kill it before you start scraping, or scrape out of its reach. GM tracks the Tithe."
    },
    {
      "name": "Elder of the Congregation",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Church Elder (candle and bowl), normal enemy of the Congregation, Aldrich's cult in the golden palace (his secret area in the Sky; groups of 2-3, often with a Bishop), for a level 7 party of 4: HP 300, AC 13, size 1, speed 4, attack +7. Roll a d4: 1 Candle Brand, 2 Votive Flame, 3 Pass the Bowl, 4 Candle Brand. Friendly, frail old hosts until the Congregation's reveal (see the Azerian Bishop). Its gimmick is Catch the Gold: scraping near it feeds its healing bowl. Comes back after an altar rest."
    }
  ],
  "Jotunheim: Church Chorister (singer, Aldrich's choir)": [
    {
      "name": "Hold the Note",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Church Chorister (singer): the four hooded choir members of Aldrich's fight (and the choir stalls of the Congregation's choir hall), for a level 7 party of 4: HP 150, AC 12, size 1, speed 0 (they kneel in their stalls), they never attack or roll. HOLD THE NOTE: while a singer lives it counts for Aldrich's Hymn of the Choir (he heals the dice x10 for each one counted). A singer that is silenced, grappled or knocked prone has its prayer broken: it doesn't count until the end of its next turn. Kill them, or just break the hymn. Outside Aldrich's fight they are the friendly choir before the Congregation's reveal, then scenery (they keep singing and never fight). Stay dead once killed."
    }
  ],
  "Jotunheim: Church Chorister (sword)": [
    {
      "name": "Choir Blade",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: attack roll vs one adjacent hero with its old long sword. Can be parried. On a miss: nothing."
    },
    {
      "name": "Overhead Cut",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Its heavy attack: a two-handed overhead chop at one adjacent hero. Attack roll. A parry still takes half. On a miss: nothing."
    },
    {
      "name": "Guard the Choir",
      "dice": "0",
      "range": 2,
      "target": "a",
      "text": "Passive, no action (never rolled). Church Chorister (sword), the choir's guard, normal enemy of the Congregation (Aldrich's golden palace, his secret area in the Sky), for a level 7 party of 4: HP 350, AC 15, size 1, speed 5, attack +7. Roll a d4: 1 Choir Blade, 2 Overhead Cut, 3 Choir Blade, 4 Overhead Cut. GUARD THE CHOIR: once per round, when a hero attacks a singer (Church Chorister) within 2 squares of it, it steps in front: it moves next to the singer (no free attacks) and the attack hits it instead (roll against its AC). Pull it away or kill it before going for the choir. Friendly until the Congregation's reveal. Comes back after an altar rest. GM applies it."
    }
  ],
  "Muspelheim: The Bright-Winged Herald (mini-boss)": [
    {
      "name": "Herald's Cut",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "His light attack: attack roll vs one adjacent hero, a fast cut of the longsword. Can be parried. On a miss: nothing."
    },
    {
      "name": "Herald's Verdict",
      "dice": "2d12",
      "range": 1,
      "target": "s",
      "text": "His heavy attack: a two-handed overhead blow of the burning longsword at one adjacent hero. Attack roll. A parry still takes half. Fire damage: a hero who takes any damage gains 1 Ember. On a miss: nothing. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Wingfire Sweep",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "No attack roll: his smoke wings flare open and fire sweeps every hero within 2 squares of him. DEX save against 10 + his attack bonus for half. Dodge only, can't be parried. Fire: each hero who takes damage gains 1 Ember. His wings are now Spread (AC 14). EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Cinder Dive",
      "dice": "2d10",
      "range": 8,
      "target": "s",
      "text": "He takes off, flies up to 8 squares (this movement never gives free attacks) and dives sword-first onto one hero, landing next to them. Attack roll. Dodge only (too fast to parry). On a hit: damage and 1 Ember (fire). On a miss: he lands next to them anyway. His wings are now Spread (AC 14). EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Folded Wings",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "No damage now: his wings fold tight around him (AC 18 again). Until the start of his next turn, the first hero who hits him in melee is lashed by the smouldering wings: they take the damage, DEX save against 10 + his attack bonus for half, and gain 1 Ember (fire). Can't be parried. Ranged attacks and spells don't trigger it. If his wings are already Folded, he uses Herald's Cut instead. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Vigil Flame",
      "dice": "4d8",
      "range": 3,
      "target": "a",
      "text": "Telegraphed: he plants his longsword in the ground and kneels (announce it; he doesn't move or attack this turn). Next turn fire erupts in a ring 3 squares around him: every hero in it takes the damage, no save. Dodge only, can't be parried; leaving the ring avoids it. Heroes standing on a safe spot (black obsidian or water) are spared completely. Each hero who takes damage gains 1 Ember. His wings are now Spread (AC 14). Odi'ram's Primordial Slam works the same way: this is the lesson. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Spread or Folded",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss of Muspelheim, guarding the gate of Izat'al's armoury (Odi'ram's old forge), for a level 7-8 party of 4: HP 1,550, AC 18 (Folded) or 14 (Spread), size 1, speed 6, flies, attack +8. Odi'ram's herald, first knight of the old god's court: the Golden Wave took his name and memory, and he keeps the gate for Izat'al now. His wings were living flame; now they are cooling smoke that only flares when he fights. Roll a d6: 1 Herald's Cut, 2 Herald's Verdict, 3 Wingfire Sweep, 4 Cinder Dive, 5 Folded Wings, 6 Vigil Flame. SPREAD OR FOLDED: he starts the fight with his wings Folded (AC 18). Wingfire Sweep, Cinder Dive and Vigil Flame leave them Spread: his AC drops to 14, and every hero who hits him in melee while they are Spread gains 1 Ember from the heat (no damage). Folded Wings closes them again (AC 18). Strike hard while the wings are open, and step onto obsidian to shed the Embers you pay for it. Stays dead. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    }
  ],
  "Muspelheim: Slag Imp": [
    {
      "name": "Burning Claws",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: flaming claws at one adjacent hero. Attack roll. Can be parried (the parry's chip damage is still fire). Fire: a hero who takes any damage gains 1 Ember. On a miss: nothing. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Fling Slag",
      "dice": "2d6",
      "range": 6,
      "target": "s",
      "text": "It scoops molten slag from its belly and hurls it at one hero within 6 squares. Attack roll. Dodge only (fire can't be parried). On a hit: damage and 1 Ember. Hit or miss, the slag splashes on the target's square and burns for 2 rounds: anyone who starts their turn there gains 1 Ember. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Stoke the Belly",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. It pounds its glowing belly: +1 Fuse at once (on top of the usual +1 at the end of its turn), then it runs up to its speed toward the biggest group of heroes. At Fuse 3, its next turn is Detonate. SHORT FUSE: the star-shaped crack in its belly is its fuse. Track Fuse (0-3): it starts at 0 and gains 1 at the end of each of its turns. At Fuse 3, its next turn is always Detonate (no roll). If it drops to 0 HP first, it bursts anyway: 1d10 per Fuse (0 Fuse = only a puff of smoke) to every hero within 1 square, DEX save against 10 + its attack bonus for half; each hero who takes damage gains 1 Ember. Killed while standing on black obsidian or in water, it fizzles out: no burst. Any burst or Detonate that catches another Slag Imp gives that imp +1 Fuse (chain reactions)."
    },
    {
      "name": "Detonate",
      "dice": "3d10",
      "range": 2,
      "target": "a",
      "text": "Never rolled: its turn at Fuse 3. It runs up to its speed to the hero with the most other heroes within 2 squares of them, then bursts: every hero within 2 squares of it takes the damage, DEX save against 10 + its attack bonus for half. Dodge only, can't be parried. Each hero who takes damage gains 1 Ember. The imp dies (no second burst). If it reaches the blast while standing in water, it fizzles: no damage. SHORT FUSE: the star-shaped crack in its belly is its fuse. Track Fuse (0-3): it starts at 0 and gains 1 at the end of each of its turns. At Fuse 3, its next turn is always Detonate (no roll). If it drops to 0 HP first, it bursts anyway: 1d10 per Fuse (0 Fuse = only a puff of smoke) to every hero within 1 square, DEX save against 10 + its attack bonus for half; each hero who takes damage gains 1 Ember. Killed while standing on black obsidian or in water, it fizzles out: no burst. Any burst or Detonate that catches another Slag Imp gives that imp +1 Fuse (chain reactions). EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Short Fuse",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Slag Imp, normal enemy of Muspelheim (groups of 2-4), for a level 7-8 party of 4: HP 340, AC 14, size 1, speed 6, attack +8. Born from the slag in Odi'ram's crucibles; Izat'al's smiths use them as living bellows and as siege charges. Roll a d4: 1 Burning Claws, 2 Fling Slag, 3 Stoke the Belly, 4 Burning Claws. SHORT FUSE: the star-shaped crack in its belly is its fuse. Track Fuse (0-3): it starts at 0 and gains 1 at the end of each of its turns. At Fuse 3, its next turn is always Detonate (no roll). If it drops to 0 HP first, it bursts anyway: 1d10 per Fuse (0 Fuse = only a puff of smoke) to every hero within 1 square, DEX save against 10 + its attack bonus for half; each hero who takes damage gains 1 Ember. Killed while standing on black obsidian or in water, it fizzles out: no burst. Any burst or Detonate that catches another Slag Imp gives that imp +1 Fuse (chain reactions). Kill them early, away from your friends, and spread out so one blast doesn't light the next. Comes back after an altar rest. GM applies it. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    }
  ],
  "Muspelheim: Pyre Imp": [
    {
      "name": "Searing Talons",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: it swoops in and rakes one adjacent hero with flaming talons. Attack roll. Can be parried (the parry's chip damage is still fire). Fire: a hero who takes any damage gains 1 Ember. On a miss: nothing. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Flame Spit",
      "dice": "2d6",
      "range": 4,
      "target": "a",
      "text": "No attack roll: it spits a 4-square line of fire. Each hero in the line makes a DEX save against 10 + its attack bonus for half. Dodge only, can't be parried. Each hero who takes damage gains 1 Ember. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Lava Breach",
      "dice": "2d8",
      "range": 8,
      "target": "a",
      "text": "It dives into a fire square within its reach and erupts from another fire square up to 8 squares away, next to a hero if it can. Every hero adjacent to where it bursts out takes the damage, DEX save against 10 + its attack bonus for half. Dodge only, can't be parried. Each hero who takes damage gains 1 Ember, and its next attack has advantage. If there is no fire square on the field, it uses Searing Talons instead. RIDE THE FIRE: fire squares are lava, burning slag (the Slag Imps' Fling Slag), and any burning zone on the field. It can sink into any fire square it touches and burst out of another fire square up to 8 squares away (Lava Breach). With no fire square on the field, it can't: it fights on its wings alone. Fight it away from the lava, and kill the Slag Imps before their puddles become its doors. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Fan the Flames",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage. It beats its wings like a forge bellows: every hero within 4 squares of it who has 2 or more Embers gains 1 more. If none has 2 or more, it uses Flame Spit instead. Cool down before it gets the chance. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Ride the Fire",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Pyre Imp, normal enemy of Muspelheim (groups of 2-3, often with Slag Imps), for a level 7-8 party of 4: HP 360, AC 15, size 1, speed 6, flies 8, attack +8. The Slag Imp's lean, winged cousin, born in the lava itself; it swims through fire like water. Roll a d4: 1 Searing Talons, 2 Flame Spit, 3 Lava Breach, 4 Fan the Flames. RIDE THE FIRE: fire squares are lava, burning slag (the Slag Imps' Fling Slag), and any burning zone on the field. It can sink into any fire square it touches and burst out of another fire square up to 8 squares away (Lava Breach). With no fire square on the field, it can't: it fights on its wings alone. Fight it away from the lava, and kill the Slag Imps before their puddles become its doors. Comes back after an altar rest. GM applies it. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    }
  ],
  "Muspelheim: Bullman Overseer (elite)": [
    {
      "name": "Hammer Fist",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "His light attack: a chain-wrapped fist at one adjacent hero. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Slaver's Lash",
      "dice": "2d6",
      "range": 4,
      "target": "s",
      "text": "His spiked whip cracks at one hero within 4 squares. Attack roll. Can be parried (a beaten parry: no damage, no pull). On a hit: damage, and a STR save against 10 + his attack bonus or pulled to a free square next to him. On a miss: nothing."
    },
    {
      "name": "Lower the Horns",
      "dice": "0",
      "range": 8,
      "target": "s",
      "text": "No damage now. He paws the ground and lowers his horns at one hero within 8 squares: announce a straight 8-square line from him through that hero, 2 squares wide (his size). Next turn is always Bull Rush along that line (no roll), even if the hero moves. BAIT THE CHARGE: Lower the Horns always comes the turn before Bull Rush. He charges in a straight line and stops at the end of it, or at the first wall, black obsidian pillar, anvil, forge or other large solid object in the way. If he slams into one, he takes 2d10 himself and is Stunned until the end of his next turn: AC 11, attacks against him have advantage, he does nothing on that turn. A lava edge stops him without stunning him. A Magma Mephit's pumice pillar breaks when he hits it (he is still stunned), and a Mephit perched on it falls. Stand in front of a pillar and roll away at the last moment."
    },
    {
      "name": "Bull Rush",
      "dice": "3d10",
      "range": 8,
      "target": "a",
      "text": "Never rolled: his turn after Lower the Horns. He charges along the announced line (this movement never gives free attacks). Every hero in the line makes a DEX save against 10 + his attack bonus: fail, full damage and knocked prone; success, half damage. Dodge only (far too heavy to parry); leaving the line before his turn avoids it. BAIT THE CHARGE: Lower the Horns always comes the turn before Bull Rush. He charges in a straight line and stops at the end of it, or at the first wall, black obsidian pillar, anvil, forge or other large solid object in the way. If he slams into one, he takes 2d10 himself and is Stunned until the end of his next turn: AC 11, attacks against him have advantage, he does nothing on that turn. A lava edge stops him without stunning him. A Magma Mephit's pumice pillar breaks when he hits it (he is still stunned), and a Mephit perched on it falls. Stand in front of a pillar and roll away at the last moment."
    },
    {
      "name": "Burning Bellow",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "No attack roll: he roars and his flaming mane flares, blasting every hero within 2 squares. DEX save against 10 + his attack bonus for half. Dodge only, can't be parried. Each hero who takes damage gains 1 Ember. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Drive the Slag",
      "dice": "0",
      "range": 4,
      "target": "a",
      "text": "No damage. He cracks his whip on a Slag Imp within 4 squares: it gains +1 Fuse at once and runs up to 4 squares toward the nearest hero (opportunity attacks as normal). At Fuse 3, its next turn is Detonate. If no Slag Imp is within 4 squares, he uses Slaver's Lash instead."
    },
    {
      "name": "Hoof Stamp",
      "dice": "2d8",
      "range": 1,
      "target": "a",
      "text": "No attack roll: he stamps his shackled hoof and the floor cracks around him. Every adjacent hero makes a STR save against 10 + his attack bonus: fail, full damage and knocked prone; success, half damage. Dodge only, can't be parried."
    },
    {
      "name": "Bait the Charge",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Bullman Overseer, elite enemy of Muspelheim (Izat'al's slave-driver in the forges, often with Slag Imps), for a level 7-8 party of 4: HP 820, AC 15, size 2, speed 7 (9 at 410 HP or less), attack +8, can't be knocked prone. Still in chains himself, he whips the imps and the forge-slaves to work Odi'ram's anvils. Roll a d6: 1 Hammer Fist, 2 Slaver's Lash, 3 Lower the Horns, 4 Burning Bellow, 5 Drive the Slag, 6 Hoof Stamp. BAIT THE CHARGE: Lower the Horns always comes the turn before Bull Rush. He charges in a straight line and stops at the end of it, or at the first wall, black obsidian pillar, anvil, forge or other large solid object in the way. If he slams into one, he takes 2d10 himself and is Stunned until the end of his next turn: AC 11, attacks against him have advantage, he does nothing on that turn. A lava edge stops him without stunning him. A Magma Mephit's pumice pillar breaks when he hits it (he is still stunned), and a Mephit perched on it falls. Stand in front of a pillar and roll away at the last moment. Comes back after an altar rest. GM applies it."
    }
  ],
  "Muspelheim: Ashmaw Hound": [
    {
      "name": "Cinder Fang",
      "dice": "2d6",
      "range": 1,
      "target": "s",
      "text": "Its light attack: a burning bite at one adjacent hero (its prey if it can). Attack roll. Can be parried (the parry's chip damage is still fire). Fire: a hero who takes any damage gains 1 Ember. On a miss: nothing. SCENT OF EMBERS: it always hunts the hero with the most Embers (ties: the nearest one); every attack and leap goes after them if it can reach them. When its bite (Cinder Fang or Worry the Prey) hits a hero who already has 3 or more Embers, that hero bursts at once (10% of their max HP, back to 0 Embers) and the hound heals 100 HP. Keep your Embers low, or let a tough hero carry the heat on purpose to pull the hounds onto them. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Hunting Leap",
      "dice": "2d8",
      "range": 6,
      "target": "s",
      "text": "It leaps up to 6 squares (this movement never gives free attacks) onto its prey, the hero with the most Embers within reach, and lands next to them. Attack roll. Dodge only (too fast to parry). On a hit: damage and a STR save against 10 + its attack bonus or knocked prone. On a miss: it lands next to them anyway. SCENT OF EMBERS: it always hunts the hero with the most Embers (ties: the nearest one); every attack and leap goes after them if it can reach them. When its bite (Cinder Fang or Worry the Prey) hits a hero who already has 3 or more Embers, that hero bursts at once (10% of their max HP, back to 0 Embers) and the hound heals 100 HP. Keep your Embers low, or let a tough hero carry the heat on purpose to pull the hounds onto them."
    },
    {
      "name": "Furnace Breath",
      "dice": "2d8",
      "range": 3,
      "target": "a",
      "text": "No attack roll: its broken ribs open and it breathes the furnace inside in a 3-square cone toward its prey. Each hero in the cone makes a DEX save against 10 + its attack bonus for half. Dodge only, can't be parried. Each hero who takes damage gains 1 Ember. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Worry the Prey",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "It clamps onto one adjacent prone hero and shakes: attack roll with advantage. Can't be parried. Fire: a hero who takes any damage gains 1 Ember. If no adjacent hero is prone, it uses Cinder Fang instead. Get up before it feeds. SCENT OF EMBERS: it always hunts the hero with the most Embers (ties: the nearest one); every attack and leap goes after them if it can reach them. When its bite (Cinder Fang or Worry the Prey) hits a hero who already has 3 or more Embers, that hero bursts at once (10% of their max HP, back to 0 Embers) and the hound heals 100 HP. Keep your Embers low, or let a tough hero carry the heat on purpose to pull the hounds onto them. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Scent of Embers",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Ashmaw Hound, normal enemy of Muspelheim (packs of 2, often with the Bullman Overseer), for a level 7-8 party of 4: HP 420, AC 15, size 2, speed 10, attack +8. The forge's hunting dogs: their broken ribs open on a furnace where the heart should be, and they track heat the way other hounds track blood. Roll a d4: 1 Cinder Fang, 2 Hunting Leap, 3 Furnace Breath, 4 Worry the Prey. SCENT OF EMBERS: it always hunts the hero with the most Embers (ties: the nearest one); every attack and leap goes after them if it can reach them. When its bite (Cinder Fang or Worry the Prey) hits a hero who already has 3 or more Embers, that hero bursts at once (10% of their max HP, back to 0 Embers) and the hound heals 100 HP. Keep your Embers low, or let a tough hero carry the heat on purpose to pull the hounds onto them. The same lesson as Odi'ram's Furnace Heart: a burst feeds the fire. Comes back after an altar rest. GM applies it. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    }
  ],
  "Muspelheim: The Caldera Horror (guardian)": [
    {
      "name": "Magma Claw",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "Its light attack: a molten claw at one hero up to 2 squares away. Attack roll. Can be parried (the parry's chip damage is still fire). Fire: a hero who takes any damage gains 1 Ember. On a miss: nothing. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Hungering Arm",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "The beast head on its arm lunges and bites one hero up to 2 squares away. Attack roll. Dodge only. On a hit: damage, 1 Ember, and the hero is held (restrained): they take 2d6 fire and gain 1 Ember at the start of each of their turns until they break free (STR check against 10 + its attack bonus, an action), an ally deals 100 damage to the Beast Arm in one round, or the arm is broken. One hero at a time: with someone held, it uses Magma Claw instead. Gone once the Beast Arm is broken (Magma Claw instead). On a miss: nothing. BREAK THE FACES: besides its body it has two extra heads, each a separate target with its own HP (track them on the sheet's notes): the SHOULDER FACE (250 HP, AC 16; its move is Second Mouth) and the BEAST ARM (300 HP, AC 16; its move is Hungering Arm). Area damage hits only the body. When a face is broken: its move is gone (that number on the d6 becomes Magma Claw), the body loses 150 HP at once, and the Horror is Staggered: it does nothing on its next turn. When both are broken, its crust splits: AC 14 for the rest of the fight. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Second Mouth",
      "dice": "3d8",
      "range": 5,
      "target": "a",
      "text": "No attack roll: the face on its shoulder vomits a 5-square line of magma. Each hero in the line makes a DEX save against 10 + its attack bonus for half. Dodge only, can't be parried. Each hero who takes damage gains 1 Ember. The line keeps burning for 2 rounds: anyone who starts their turn on it gains 1 Ember. Gone once the Shoulder Face is broken (Magma Claw instead). BREAK THE FACES: besides its body it has two extra heads, each a separate target with its own HP (track them on the sheet's notes): the SHOULDER FACE (250 HP, AC 16; its move is Second Mouth) and the BEAST ARM (300 HP, AC 16; its move is Hungering Arm). Area damage hits only the body. When a face is broken: its move is gone (that number on the d6 becomes Magma Claw), the body loses 150 HP at once, and the Horror is Staggered: it does nothing on its next turn. When both are broken, its crust splits: AC 14 for the rest of the fight. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Cinderstorm",
      "dice": "2d6",
      "range": 3,
      "target": "a",
      "text": "No attack roll: its torn wings beat once and a storm of burning ash blasts every hero within 3 squares. DEX save against 10 + its attack bonus for half. Dodge only, can't be parried. Each hero who takes damage gains 1 Ember and makes a STR save or is pushed 2 squares away from it (into lava = a real fall into fire: 2d10 more and 2 Embers, GM). EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Lava Wake",
      "dice": "2d10",
      "range": 6,
      "target": "a",
      "text": "No attack roll: it stamps its melting leg and the ground opens: a 3x3 area within 6 squares of it becomes lava for 2 rounds (mark it). Every hero in it now makes a DEX save against 10 + its attack bonus for half and gains 1 Ember if hit; anyone who starts their turn in it takes 2d10 and gains 2 Embers. Dodge only, can't be parried. It counts as a fire square (Pyre Imps can use it). EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Drink the Embers",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No attack roll, no save. All its mouths breathe in: every hero within 6 squares who has Embers takes 1d10 per Ember they have (x10 on the table as usual) and drops to 0 Embers. It heals the total damage dealt. Heroes with 0 Embers lose nothing. Cool down before you get close: the hotter you are, the more you feed it. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Break the Faces",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Guardian of the caldera crossing, the last lava field before Odi'ram's throne-forge, for a level 7-8 party of 4: HP 2,100, AC 17 (14 once both faces are broken), size 3, speed 5, attack +8, can't be pushed or knocked prone. Odi'ram's own lava grew faces as it cooled; Izat'al chained it at his door like a dog. Wherever it walks it leaves molten footprints. Roll a d6: 1 Magma Claw, 2 Hungering Arm, 3 Second Mouth, 4 Cinderstorm, 5 Lava Wake, 6 Drink the Embers. BREAK THE FACES: besides its body it has two extra heads, each a separate target with its own HP (track them on the sheet's notes): the SHOULDER FACE (250 HP, AC 16; its move is Second Mouth) and the BEAST ARM (300 HP, AC 16; its move is Hungering Arm). Area damage hits only the body. When a face is broken: its move is gone (that number on the d6 becomes Magma Claw), the body loses 150 HP at once, and the Horror is Staggered: it does nothing on its next turn. When both are broken, its crust splits: AC 14 for the rest of the fight. Break the faces, keep your Embers low near it, and never fight it next to the lava. Stays dead. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    }
  ],
  "Muspelheim: Magma Mephit": [
    {
      "name": "Lashing Tongue",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "Its light attack: its long burning tongue lashes one hero up to 2 squares away (it can reach down from its perch). Attack roll. Can be parried (the parry's chip damage is still fire). Fire: a hero who takes any damage gains 1 Ember. On a miss: nothing. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Magma Drip",
      "dice": "2d8",
      "range": 4,
      "target": "a",
      "text": "No attack roll: it shakes its dripping wings over up to 2 heroes within 4 squares. Each makes a DEX save against 10 + its attack bonus for half. Dodge only, can't be parried. Each hero who takes damage gains 1 Ember, and their square keeps burning for 2 rounds (anyone who starts their turn there gains 1 Ember; it counts as a fire square for Pyre Imps). EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Wingtip Rake",
      "dice": "2d8",
      "range": 8,
      "target": "s",
      "text": "It drops from its perch, flies up to 8 squares (this movement never gives free attacks), rakes one hero with its wing claws and flies back up to a pillar. Attack roll. Dodge only (too fast to parry). On a hit: damage. On a miss: nothing. A hero who readied an attack can hit it as it passes. HIGH PERCH: at the end of each of its turns it flies back up onto a pumice pillar within 8 squares (place 2-3 pillars where Mephits roost). While perched it has +2 AC (17) and only ranged attacks, spells and reach weapons can hit it. A pillar has 150 HP and AC 12 (any hero can attack it). When a pillar breaks with a Mephit on it, the Mephit falls: 1d10 damage, prone, and it can only crawl and fly back up on its next turn, so melee can reach it until then. A Bullman's Bull Rush that hits a pillar breaks it too. With no pillar left, it stays on the ground (AC 15)."
    },
    {
      "name": "Molten Hail",
      "dice": "2d6",
      "range": 8,
      "target": "a",
      "text": "No attack roll: it beats its wings and flings a hail of molten droplets over a 3x3 area within 8 squares. Each hero in it makes a DEX save against 10 + its attack bonus for half. Dodge only, can't be parried. Each hero who takes damage gains 1 Ember. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "High Perch",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Magma Mephit, normal enemy of Muspelheim (groups of 2-3), for a level 7-8 party of 4: HP 380, AC 15 (17 while perched), size 2, speed 4, flies 8, attack +8. The forge's gargoyles: they roost on the pumice pillars above Odi'ram's anvils and drip magma on whatever passes below. Roll a d4: 1 Lashing Tongue, 2 Magma Drip, 3 Wingtip Rake, 4 Molten Hail. HIGH PERCH: at the end of each of its turns it flies back up onto a pumice pillar within 8 squares (place 2-3 pillars where Mephits roost). While perched it has +2 AC (17) and only ranged attacks, spells and reach weapons can hit it. A pillar has 150 HP and AC 12 (any hero can attack it). When a pillar breaks with a Mephit on it, the Mephit falls: 1d10 damage, prone, and it can only crawl and fly back up on its next turn, so melee can reach it until then. A Bullman's Bull Rush that hits a pillar breaks it too. With no pillar left, it stays on the ground (AC 15). Bring them down: break the pillars, or bait a Bullman's charge into one. Comes back after an altar rest. GM applies it."
    }
  ],
  "Muspelheim: Ashfeather Seraph (elite)": [
    {
      "name": "Morningstar Swing",
      "dice": "2d8",
      "range": 2,
      "target": "s",
      "text": "His main attack: a sweeping blow of the morningstar at one hero up to 2 squares away. Attack roll; add 1d8 per Momentum. Can be parried (a beaten parry: no damage and his Momentum drops to 0; a parry otherwise still takes half). At 2+ Momentum it is fire: a hero who takes any damage gains 1 Ember. At 3 it hits every hero within 2 squares. Then +1 Momentum (max 3). On a miss: nothing, +1 Momentum. WINDING MOMENTUM: track Momentum (0-3). Each Morningstar Swing and Falling Star adds 1 after it lands or misses; Rising Star adds 2. Each point adds +1d8 to Morningstar Swing. At 2+ Momentum the head is red-hot: his morningstar hits are fire (Embers, and a parry's chip damage too). At 3, Morningstar Swing hits every hero within 2 squares of him (one attack roll each). It drops to 0 when a hero beats his attack with a Parry, or when he is knocked prone, stunned, or pushed. Parry the steel before it heats up. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Gauntlet Blow",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "His light attack: an armoured fist at one adjacent hero. Attack roll. Can be parried. On a hit: damage and a STR save against 10 + his attack bonus or pushed 2 squares away (room to swing). On a miss: nothing."
    },
    {
      "name": "Feather Gale",
      "dice": "2d6",
      "range": 2,
      "target": "a",
      "text": "No attack roll: his ash-grey wings beat once and a gale of ash hits every hero within 2 squares. STR save against 10 + his attack bonus: fail, full damage and pushed 2 squares away; success, half damage. Dodge only, can't be parried."
    },
    {
      "name": "Falling Star",
      "dice": "3d8",
      "range": 6,
      "target": "s",
      "text": "He takes off, flies up to 6 squares (this movement never gives free attacks) and smashes the morningstar down on one hero, landing next to them. Attack roll. Dodge only (too heavy to parry). On a hit: damage (fire at 2+ Momentum: 1 Ember). Hit or miss: +1 Momentum. WINDING MOMENTUM: track Momentum (0-3). Each Morningstar Swing and Falling Star adds 1 after it lands or misses; Rising Star adds 2. Each point adds +1d8 to Morningstar Swing. At 2+ Momentum the head is red-hot: his morningstar hits are fire (Embers, and a parry's chip damage too). At 3, Morningstar Swing hits every hero within 2 squares of him (one attack roll each). It drops to 0 when a hero beats his attack with a Parry, or when he is knocked prone, stunned, or pushed. Parry the steel before it heats up. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Rising Star",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "No damage. He raises the morningstar and spins it until the head glows: +2 Momentum (max 3). Announce it: his next swing is coming hot. Ready a Parry or get out of reach. WINDING MOMENTUM: track Momentum (0-3). Each Morningstar Swing and Falling Star adds 1 after it lands or misses; Rising Star adds 2. Each point adds +1d8 to Morningstar Swing. At 2+ Momentum the head is red-hot: his morningstar hits are fire (Embers, and a parry's chip damage too). At 3, Morningstar Swing hits every hero within 2 squares of him (one attack roll each). It drops to 0 when a hero beats his attack with a Parry, or when he is knocked prone, stunned, or pushed. Parry the steel before it heats up."
    },
    {
      "name": "Winding Momentum",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Ashfeather Seraph, elite enemy of Muspelheim (often in pairs in the armoury halls, near the Bright-Winged Herald's gate), for a level 7-8 party of 4: HP 780, AC 17, size 1, speed 6, flies 6, attack +8. A fallen angel of Odi'ram's court like the Herald; his feathers have not burned yet, they have turned to grey ash that still holds its shape. Roll a d6: 1 Morningstar Swing, 2 Gauntlet Blow, 3 Feather Gale, 4 Falling Star, 5 Morningstar Swing, 6 Rising Star. WINDING MOMENTUM: track Momentum (0-3). Each Morningstar Swing and Falling Star adds 1 after it lands or misses; Rising Star adds 2. Each point adds +1d8 to Morningstar Swing. At 2+ Momentum the head is red-hot: his morningstar hits are fire (Embers, and a parry's chip damage too). At 3, Morningstar Swing hits every hero within 2 squares of him (one attack roll each). It drops to 0 when a hero beats his attack with a Parry, or when he is knocked prone, stunned, or pushed. Parry the steel before it heats up. Comes back after an altar rest. GM applies it. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    }
  ],
  "Muspelheim: The Two-Throated Executioner (mini-boss)": [
    {
      "name": "Cleaving Chop",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "His heavy attack: a chop of the notched greataxe at one hero up to 2 squares away. Attack roll. A parry still takes half. On a miss: nothing."
    },
    {
      "name": "Haft Sweep",
      "dice": "2d6",
      "range": 2,
      "target": "a",
      "text": "No attack roll: he sweeps the axe's long haft around him. Every hero within 2 squares makes a STR save against 10 + his attack bonus: fail, full damage and knocked prone; success, half damage. Can be parried (a parry still takes half and keeps you standing). A prone Condemned gets no save against the Beheading Stroke."
    },
    {
      "name": "Twin-Throat Roar",
      "dice": "2d8",
      "range": 3,
      "target": "a",
      "text": "No attack roll: both heads roar and his burning mane flares, blasting every hero within 3 squares. DEX save against 10 + his attack bonus for half. Dodge only, can't be parried. Each hero who takes damage gains 1 Ember (and a hero who bursts becomes Condemned). EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Chain Hook",
      "dice": "1d10",
      "range": 4,
      "target": "s",
      "text": "He flings the chain hanging from his axe at one hero within 4 squares (a Condemned hero first). Attack roll. Dodge only. On a hit: damage and pulled to a free square next to him. On a miss: nothing."
    },
    {
      "name": "Raise the Axe",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage now. He moves up to his speed toward a Condemned hero and raises the axe over them (announce it). Next turn is always the Beheading Stroke on that hero (no roll), wherever they are within his reach after he moves. With no Condemned hero, he names the hero with the lowest current HP first. THE CONDEMNED: at the start of the fight he names one hero Condemned (the one with the lowest current HP); after that, every hero whose Embers burst becomes Condemned at once (it moves to them). Below 750 HP his second head wakes: he keeps two Condemned at once (the newest burst replaces the older of the two). Raise the Axe always targets a Condemned hero, and the Beheading Stroke follows on his next turn. THREE WAYS OUT: an ally adjacent to the Condemned can Stand In as their reaction (swap places and take the stroke instead; they may Parry it, a parry still takes half); dealing 150 damage to him between the raise and the stroke staggers him and the stroke is lost; or don't burst."
    },
    {
      "name": "Beheading Stroke",
      "dice": "6d10",
      "range": 2,
      "target": "s",
      "text": "Never rolled: his turn after Raise the Axe. He moves up to his speed and brings the axe down on the Condemned hero within 2 squares. No attack roll: DEX save against 10 + his attack bonus for half; a prone or restrained hero gets no save. Dodge only (unless an ally Stands In: they may Parry, a parry still takes half). If the hero is out of his reach after he moves, the stroke hits the ground: nothing. Lost if he was staggered (150 damage since the raise). THE CONDEMNED: at the start of the fight he names one hero Condemned (the one with the lowest current HP); after that, every hero whose Embers burst becomes Condemned at once (it moves to them). Below 750 HP his second head wakes: he keeps two Condemned at once (the newest burst replaces the older of the two). Raise the Axe always targets a Condemned hero, and the Beheading Stroke follows on his next turn. THREE WAYS OUT: an ally adjacent to the Condemned can Stand In as their reaction (swap places and take the stroke instead; they may Parry it, a parry still takes half); dealing 150 damage to him between the raise and the stroke staggers him and the stroke is lost; or don't burst."
    },
    {
      "name": "The Condemned",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss of Muspelheim, the execution yard of Izat'al's armoury, for a level 7-8 party of 4: HP 1,500, AC 16, size 2, speed 6, attack +8, can't be knocked prone. Izat'al's executioner: he beheads the forge-slaves who fail at Odi'ram's anvils and wears their skulls on his belt; his two heads scream in turn, one in rage, one in judgment. Roll a d6: 1 Cleaving Chop, 2 Haft Sweep, 3 Twin-Throat Roar, 4 Chain Hook, 5 Raise the Axe, 6 Cleaving Chop. THE CONDEMNED: at the start of the fight he names one hero Condemned (the one with the lowest current HP); after that, every hero whose Embers burst becomes Condemned at once (it moves to them). Below 750 HP his second head wakes: he keeps two Condemned at once (the newest burst replaces the older of the two). Raise the Axe always targets a Condemned hero, and the Beheading Stroke follows on his next turn. THREE WAYS OUT: an ally adjacent to the Condemned can Stand In as their reaction (swap places and take the stroke instead; they may Parry it, a parry still takes half); dealing 150 damage to him between the raise and the stroke staggers him and the stroke is lost; or don't burst. Mark the Condemned with a token so the table can see it. Stays dead. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    }
  ],
  "Muspelheim: Many-Eyed Cherub (elite)": [
    {
      "name": "Searing Touch",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Her light attack: a burning hand laid on one adjacent hero. Attack roll. Can be parried (the parry's chip damage is still fire). Fire: a hero who takes any damage gains 1 Ember. On a miss: nothing. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Six-Winged Sweep",
      "dice": "2d6",
      "range": 2,
      "target": "a",
      "text": "No attack roll: all six wings sweep around her. Every hero within 2 squares makes a STR save against 10 + her attack bonus: fail, full damage and pushed 2 squares away; success, half damage. Dodge only, can't be parried."
    },
    {
      "name": "Open the Eyes",
      "dice": "0",
      "range": 10,
      "target": "a",
      "text": "No damage now. Every eye on her wings opens and burns (announce it to the table). Her next turn is always the Righteous Gaze (no roll). LOOK AWAY: Open the Eyes is always followed by the Righteous Gaze on her next turn. Before then, each hero can turn their back on her (no action; their attacks have disadvantage and they can't target her with anything that needs sight until her turn) or get behind full cover (a pillar, a wall, a big anvil). Those heroes take nothing. Every other hero within 10 squares who can see her is struck: dodging doesn't help, and the gaze can't be parried."
    },
    {
      "name": "Righteous Gaze",
      "dice": "4d8",
      "range": 10,
      "target": "a",
      "text": "Never rolled: her turn after Open the Eyes. Every hero within 10 squares who can see her and didn't turn their back takes the damage and gains 2 Embers (fire). No attack roll, no save; dodging doesn't help and it can't be parried. Then her eyes close. LOOK AWAY: Open the Eyes is always followed by the Righteous Gaze on her next turn. Before then, each hero can turn their back on her (no action; their attacks have disadvantage and they can't target her with anything that needs sight until her turn) or get behind full cover (a pillar, a wall, a big anvil). Those heroes take nothing. Every other hero within 10 squares who can see her is struck: dodging doesn't help, and the gaze can't be parried. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Lament of the Court",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. She weeps ash and sings for the fallen court: every Bright-Winged Herald and Ashfeather Seraph within 6 squares of her heals 150 HP. If none is within 6 squares, she uses Pillar of Penance instead. Kill her first."
    },
    {
      "name": "Pillar of Penance",
      "dice": "2d10",
      "range": 8,
      "target": "s",
      "text": "No attack roll: a pillar of fire falls on one hero within 8 squares. DEX save against 10 + her attack bonus for half. Dodge only, can't be parried. A hero who takes damage gains 1 Ember. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Look Away",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Many-Eyed Cherub, elite enemy of Muspelheim (the armoury's ruined chapel, often with the Ashfeather Seraphs or the Bright-Winged Herald), for a level 7-8 party of 4: HP 640, AC 15, size 1, speed 5, hovers and flies 8, attack +8. The watcher of Odi'ram's court, the eyes that kept his forge-fire; now she keeps watch for Izat'al and mourns the angels who fell beside her. Roll a d6: 1 Searing Touch, 2 Six-Winged Sweep, 3 Open the Eyes, 4 Lament of the Court, 5 Pillar of Penance, 6 Open the Eyes. LOOK AWAY: Open the Eyes is always followed by the Righteous Gaze on her next turn. Before then, each hero can turn their back on her (no action; their attacks have disadvantage and they can't target her with anything that needs sight until her turn) or get behind full cover (a pillar, a wall, a big anvil). Those heroes take nothing. Every other hero within 10 squares who can see her is struck: dodging doesn't help, and the gaze can't be parried. Comes back after an altar rest. GM applies it. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    }
  ],
  "Muspelheim: Coalgrin Imp": [
    {
      "name": "Burning Slap",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "Its light attack: a flaming slap at one adjacent hero. Attack roll. Can be parried (the parry's chip damage is still fire). Fire: a hero who takes any damage gains 1 Ember. On a miss: nothing. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Live Coal",
      "dice": "1d10",
      "range": 6,
      "target": "s",
      "text": "It pulls a live coal from an anvil and flicks it at one hero within 6 squares. Attack roll. Dodge only (fire can't be parried). On a hit: damage, 1 Ember, and the coal sticks: they are now holding it. On a miss: nothing. HOT POTATO: a hero hit by Live Coal holds the coal (one coal per imp; a new one replaces its old one). The holder gains 1 Ember at the end of each of their turns while they hold it. No action: they can pass it to an adjacent ally. As an action they can throw it back at any imp within 6 squares: attack roll with their own bonus; on a hit the imp takes 2d10 fire and is stunned until the end of its next turn, and the coal is gone; on a miss it lands and burns out. An imp whose coal is thrown back can't use Live Coal until it is gone. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Flicker Swap",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. It vanishes in a puff of sparks and swaps places with one hero within 6 squares: WIS save against 10 + its attack bonus to resist. On a failed save they appear on its square (if that square is burning slag or lava, they take its effect at once: 1 Ember for slag, 2d10 and 2 Embers for lava). If they resist, it swaps with another imp within 6 squares instead, or does nothing. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Molten Grin",
      "dice": "2d6",
      "range": 3,
      "target": "a",
      "text": "No attack roll: it opens its huge grin and spits molten rock in a 3-square cone. Each hero in it makes a DEX save against 10 + its attack bonus for half. Dodge only, can't be parried. Each hero who takes damage gains 1 Ember. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Hot Potato",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Coalgrin Imp, normal enemy of Muspelheim (1-3, with Slag Imps and Pyre Imps), for a level 7-8 party of 4: HP 340, AC 15, size 1, speed 7, attack +8. The third imp of the forge: it never stops grinning and loves pranks that end in burns; it steals live coals from Odi'ram's anvils and sticks them on people. Roll a d4: 1 Burning Slap, 2 Live Coal, 3 Flicker Swap, 4 Molten Grin. HOT POTATO: a hero hit by Live Coal holds the coal (one coal per imp; a new one replaces its old one). The holder gains 1 Ember at the end of each of their turns while they hold it. No action: they can pass it to an adjacent ally. As an action they can throw it back at any imp within 6 squares: attack roll with their own bonus; on a hit the imp takes 2d10 fire and is stunned until the end of its next turn, and the coal is gone; on a miss it lands and burns out. An imp whose coal is thrown back can't use Live Coal until it is gone. Throw it back. Comes back after an altar rest. GM applies it. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    }
  ],
  "Ginnungagap: Faceless Watcher (cleaver and shield)": [
    {
      "name": "Slab Cleave",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Its heavy attack: the huge stone-slab cleaver comes down on one Heard hero up to 2 squares away. Attack roll. A parry still takes half (it's a slab of stone). On a miss: nothing."
    },
    {
      "name": "Hooked Pommel",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: it reverses the cleaver and catches one Heard hero up to 2 squares away with the iron hook on its pommel. Attack roll. Can be parried (a beaten parry: no damage, no pull). On a hit: damage and pulled to a free square next to it (they stay Heard). On a miss: nothing."
    },
    {
      "name": "Hollow Inhale",
      "dice": "2d8",
      "range": 4,
      "target": "a",
      "text": "Void move. Its round mouth gapes and drinks in the void: a 4-square cone aimed at the last sound it heard (it can catch heroes who aren't Heard). No attack roll: each hero in the cone makes a STR save against 10 + its attack bonus. Fail: full damage, pulled 2 squares toward it and 1 Drag. Success: half damage, not pulled. Dodge only, can't be parried. An anchored hero takes the damage but isn't pulled. Every hero it pulls is Heard. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Shield Shove",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "It slams the round shield into one adjacent Heard hero. Attack roll. Can be parried (a beaten parry: no damage, no push). On a hit: damage and pushed 2 squares (so they stay Heard); pushed into a wall, a pillar or floating debris, they fall prone. On a miss: nothing."
    },
    {
      "name": "Listen",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. Never rolled: its turn when no hero is Heard. It tilts its faceless head and drifts up to its speed toward the last place it heard a hero. Until its next turn, any hero within 6 squares who moves even 1 square is Heard, and its next attack against them has advantage. Stand still and let it pass. FACELESS: it has no eyes and hunts by sound. A hero is Heard if, since its last turn, they moved 2 or more squares (walking, flying, or pulled or pushed), attacked it, or cast a spell within 3 squares of it. Its attacks can only target Heard heroes (the nearest first); if no hero is Heard, it uses Listen instead. A hero it can't hear has advantage on their first attack against it each round (then they are Heard). Darkness, invisibility and stealth mean nothing to it; stillness does. An anchored hero isn't moved by pulls, so they stay quiet."
    },
    {
      "name": "Faceless",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Faceless Watcher with cleaver and shield, normal enemy of Ginnungagap (groups of 2-3, often with the blade Watchers), for a level 8-9 party of 4: HP 480, AC 17, size 1, speed 6, flies 6, attack +9. Once an angel of Odi'ram's court; Izat'al cut its face away to make Yesod's eyes and threw the blind body into Ginnungagap. Now it keeps watch for Xibalba among the floating debris, listening, its open mouth still trying to drink the light it can't see. Roll a d6: 1 Slab Cleave, 2 Hooked Pommel, 3 Hollow Inhale, 4 Shield Shove, 5 Slab Cleave, 6 Hooked Pommel. FACELESS: it has no eyes and hunts by sound. A hero is Heard if, since its last turn, they moved 2 or more squares (walking, flying, or pulled or pushed), attacked it, or cast a spell within 3 squares of it. Its attacks can only target Heard heroes (the nearest first); if no hero is Heard, it uses Listen instead. A hero it can't hear has advantage on their first attack against it each round (then they are Heard). Darkness, invisibility and stealth mean nothing to it; stillness does. An anchored hero isn't moved by pulls, so they stay quiet. Comes back after an altar rest. GM applies it. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    }
  ],
  "Ginnungagap: Faceless Watcher (blades)": [
    {
      "name": "Long Blade Lunge",
      "dice": "1d12",
      "range": 2,
      "target": "s",
      "text": "Its light attack: a long thrust of the straight blade at one Heard hero up to 2 squares away. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Crossed Blades",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Its heavy attack: the long blade and the short blade cut across one adjacent Heard hero, two attack rolls with their own damage. A parry still takes half of each. On a miss: nothing for that cut."
    },
    {
      "name": "Hollow Inhale",
      "dice": "2d8",
      "range": 4,
      "target": "a",
      "text": "Void move. Its round mouth gapes and drinks in the void: a 4-square cone aimed at the last sound it heard (it can catch heroes who aren't Heard). No attack roll: each hero in the cone makes a STR save against 10 + its attack bonus. Fail: full damage, pulled 2 squares toward it and 1 Drag. Success: half damage, not pulled. Dodge only, can't be parried. An anchored hero takes the damage but isn't pulled. Every hero it pulls is Heard. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Plummet",
      "dice": "2d10",
      "range": 8,
      "target": "s",
      "text": "Void move. It beats its wings once, rises, and drops on one Heard hero within 8 squares, landing next to them far heavier than it should: the void pulls it down. Attack roll. Dodge only (too fast and heavy to parry). On a hit: damage, a STR save against 10 + its attack bonus or knocked prone, and 1 Drag. On a miss: it lands next to them anyway, and the crash is loud: every hero within 2 squares of it is Heard. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Listen",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. Never rolled: its turn when no hero is Heard. It tilts its faceless head and drifts up to its speed toward the last place it heard a hero. Until its next turn, any hero within 6 squares who moves even 1 square is Heard, and its next attack against them has advantage. Stand still and let it pass. FACELESS: it has no eyes and hunts by sound. A hero is Heard if, since its last turn, they moved 2 or more squares (walking, flying, or pulled or pushed), attacked it, or cast a spell within 3 squares of it. Its attacks can only target Heard heroes (the nearest first); if no hero is Heard, it uses Listen instead. A hero it can't hear has advantage on their first attack against it each round (then they are Heard). Darkness, invisibility and stealth mean nothing to it; stillness does. An anchored hero isn't moved by pulls, so they stay quiet."
    },
    {
      "name": "Faceless",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Faceless Watcher with blades, normal enemy of Ginnungagap (groups of 2-3, often with the cleaver Watchers), for a level 8-9 party of 4: HP 420, AC 15, size 1, speed 6, flies 8, attack +9. Once an angel of Odi'ram's court; Izat'al cut its face away to make Yesod's eyes and threw the blind body into Ginnungagap. Now it keeps watch for Xibalba among the floating debris, listening, its open mouth still trying to drink the light it can't see. Roll a d6: 1 Long Blade Lunge, 2 Crossed Blades, 3 Hollow Inhale, 4 Plummet, 5 Long Blade Lunge, 6 Plummet. FACELESS: it has no eyes and hunts by sound. A hero is Heard if, since its last turn, they moved 2 or more squares (walking, flying, or pulled or pushed), attacked it, or cast a spell within 3 squares of it. Its attacks can only target Heard heroes (the nearest first); if no hero is Heard, it uses Listen instead. A hero it can't hear has advantage on their first attack against it each round (then they are Heard). Darkness, invisibility and stealth mean nothing to it; stillness does. An anchored hero isn't moved by pulls, so they stay quiet. Comes back after an altar rest. GM applies it. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    }
  ],
  "Ginnungagap: Lidless Cherub": [
    {
      "name": "Stalk Lash",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: its twisted flesh stalk whips one hero up to 2 squares away. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Lidless Gaze",
      "dice": "0",
      "range": 10,
      "target": "s",
      "text": "No damage. Eye only. The great eye fixes on one hero it can see within 10 squares: that hero is Seen. Can't be dodged or parried (it's a look). If no hero is in its line of sight, it uses Void Glare on the nearest hero it can reach instead. EYE OR MAW: while the eye is open, Lidless Gaze can make one hero Seen (only one at a time; a new gaze moves it). Every Faceless Watcher treats a Seen hero as Heard, wherever they are and however still they stand. Seen ends when the hero ends their turn out of its line of sight (behind a pillar, floating debris or a wall) or when it splits open. SPLIT OPEN: a single hit of 100+ damage, a critical hit on it, or dropping to 200 HP tears the eye apart (swap in the maw mini): Seen ends at once and it can't Gaze again, its AC drops to 14, and from its next turn it rolls a d4 instead: 1 Maw Bite, 2 Starving Pull, 3 Maw Bite, 4 Stalk Lash. Close the eye, then mind the teeth. FACELESS (the Watchers' rule): a Faceless Watcher can only attack Heard heroes."
    },
    {
      "name": "Void Glare",
      "dice": "2d8",
      "range": 10,
      "target": "s",
      "text": "Void move. Eye only. Its pupil opens wide and a thin violet beam of void pulls at one hero within 10 squares (a Seen hero first). Attack roll. Dodge only (a beam). On a hit: damage, pulled 2 squares toward it, and 1 Drag. On a miss: nothing. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Maw Bite",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "Maw only. Its heavy attack: the split head lunges and its needle fangs close on one adjacent hero. Attack roll. A parry still takes half. On a miss: nothing."
    },
    {
      "name": "Starving Pull",
      "dice": "1d8",
      "range": 4,
      "target": "s",
      "text": "Void move. Maw only. The maw gapes and inhales one hero within 4 squares. No attack roll: STR save against 10 + its attack bonus. Fail: damage, pulled to a free square next to it, 1 Drag, and its next Maw Bite against them has advantage. Success: half damage, not pulled. Dodge only, can't be parried. An anchored hero takes the damage but isn't pulled. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Split Open",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Lidless Cherub, normal enemy of Ginnungagap (1-2, almost always with Faceless Watchers), for a level 8-9 party of 4: HP 400, AC 16 (eye) or 14 (maw), size 1, speed 2, hovers and flies 8, attack +9. Izat'al's first drafts of Yesod's eyes, grown from the faces she cut from the Watchers and given wings; the ones that saw wrong she threw into the void. They drift and stare, and the blind Watchers follow where they look. Some have rotted open into mouths. Roll a d6 while the eye is open: 1 Stalk Lash, 2 Lidless Gaze, 3 Void Glare, 4 Stalk Lash, 5 Void Glare, 6 Lidless Gaze. EYE OR MAW: while the eye is open, Lidless Gaze can make one hero Seen (only one at a time; a new gaze moves it). Every Faceless Watcher treats a Seen hero as Heard, wherever they are and however still they stand. Seen ends when the hero ends their turn out of its line of sight (behind a pillar, floating debris or a wall) or when it splits open. SPLIT OPEN: a single hit of 100+ damage, a critical hit on it, or dropping to 200 HP tears the eye apart (swap in the maw mini): Seen ends at once and it can't Gaze again, its AC drops to 14, and from its next turn it rolls a d4 instead: 1 Maw Bite, 2 Starving Pull, 3 Maw Bite, 4 Stalk Lash. Close the eye, then mind the teeth. FACELESS (the Watchers' rule): a Faceless Watcher can only attack Heard heroes. Comes back after an altar rest. GM applies it. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    }
  ],
  "Ginnungagap: The Arch Watcher (guardian)": [
    {
      "name": "Crowned Mace",
      "dice": "2d12",
      "range": 2,
      "target": "s",
      "text": "His heavy attack: the great spiked mace comes down on one hero up to 2 squares away. Attack roll. A parry still takes half. On a miss: nothing."
    },
    {
      "name": "Pommel Spike",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "His light attack: he drives the spiked iron pommel of the mace into one adjacent hero. Attack roll. Can be parried. On a hit: damage and pushed 1 square. On a miss: nothing."
    },
    {
      "name": "Cast the Eye",
      "dice": "3d8",
      "range": 8,
      "target": "a",
      "text": "Void move. Only while the eye is in his hand. He hurls the held eye onto a square up to 8 squares away: every hero within 1 square of where it lands takes the damage, DEX save against 10 + his attack bonus for half (a hero who fails gains 1 Drag). Dodge only, can't be parried. It stays there as an Eye-Well. THE HELD EYE: he holds the first eye Izat'al ever grew, a seed of the void. Cast the Eye throws it onto a square and it becomes an Eye-Well (mark it): at the start of each round it pulls every hero within 4 squares 1 square toward it (2 squares once he is below 1,200 HP; a STR save against 10 + his attack bonus resists, anchored heroes aren't moved), and a hero who ends their turn next to it gains 1 Drag. SEIZE IT: a hero next to the Eye-Well can pick it up (an action, STR check against 10 + his attack bonus); while carried it doesn't pull, but the carrier gains 1 Drag at the start of each of their turns and can't anchor (they can drop it, no action: it becomes an Eye-Well where it falls). FEED HIM HIS EYE: a carrier next to him can ram it into his mouth (an action, attack roll against his AC). Hit: he swallows his own void: 300 damage (no roll) and he is Held Down until the end of his next turn (prone, speed 0, attacks against him have advantage); the eye is back in his hand after. Miss: it falls on his square and he picks it up. While the eye is in his hand, a 3 on his d6 is Cast the Eye; while it is out, it is Call the Eye. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Call the Eye",
      "dice": "2d8",
      "range": 8,
      "target": "a",
      "text": "Void move. Only while the eye is out (a 3 on his d6). He opens his hand and the eye flies back to him in a straight line. Every hero on that line (the carrier first, if a hero holds it) makes a STR save against 10 + his attack bonus: fail, damage, pulled 2 squares toward him and 1 Drag (a carrier who fails is pulled all the way to him and drops it); success, half damage, not moved. Dodge only, can't be parried. Anchored heroes take the damage but aren't moved. THE HELD EYE: he holds the first eye Izat'al ever grew, a seed of the void. Cast the Eye throws it onto a square and it becomes an Eye-Well (mark it): at the start of each round it pulls every hero within 4 squares 1 square toward it (2 squares once he is below 1,200 HP; a STR save against 10 + his attack bonus resists, anchored heroes aren't moved), and a hero who ends their turn next to it gains 1 Drag. SEIZE IT: a hero next to the Eye-Well can pick it up (an action, STR check against 10 + his attack bonus); while carried it doesn't pull, but the carrier gains 1 Drag at the start of each of their turns and can't anchor (they can drop it, no action: it becomes an Eye-Well where it falls). FEED HIM HIS EYE: a carrier next to him can ram it into his mouth (an action, attack roll against his AC). Hit: he swallows his own void: 300 damage (no roll) and he is Held Down until the end of his next turn (prone, speed 0, attacks against him have advantage); the eye is back in his hand after. Miss: it falls on his square and he picks it up. While the eye is in his hand, a 3 on his d6 is Cast the Eye; while it is out, it is Call the Eye. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Tentacle Snare",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "Void move. The clawed tentacles around his feet lash out at every hero within 2 squares. No attack roll: STR save against 10 + his attack bonus. Fail: damage, restrained until the end of their next turn (an ally's action or a STR check as an action frees them), and 1 Drag. Success: half damage. Dodge only, can't be parried. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Gravemace Slam",
      "dice": "4d10",
      "range": 3,
      "target": "a",
      "text": "Void move. Telegraphed: he lifts the mace high and the void bends toward its head (announce it). At the start of his next turn he slams it down: first every hero within 3 squares of him is pulled 1 square toward him (anchored heroes aren't), then each of them takes the damage, DEX save against 10 + his attack bonus for half; a hero who fails gains 1 Drag. Dodge only, can't be parried. Lost if he is Held Down before it lands. Anchor or get out of reach. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "The Held Eye",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Guardian of Ginnungagap: the warden of Xibalba's gate, the last room before her, for a level 8-9 party of 4: HP 2,400, AC 17, size 2, speed 6, flies 6, attack +9, can't be knocked prone or restrained (only his own eye brings him down). The only angel Izat'al let keep his sight: he wears the faces of his blind brothers, the Faceless Watchers, as a crown of eyes, and nothing in his room can hide from him (Faceless and Seen don't apply to him). Roll a d6: 1 Crowned Mace, 2 Pommel Spike, 3 Cast the Eye (Call the Eye while the eye is out), 4 Tentacle Snare, 5 Gravemace Slam, 6 Crowned Mace. THE HELD EYE: he holds the first eye Izat'al ever grew, a seed of the void. Cast the Eye throws it onto a square and it becomes an Eye-Well (mark it): at the start of each round it pulls every hero within 4 squares 1 square toward it (2 squares once he is below 1,200 HP; a STR save against 10 + his attack bonus resists, anchored heroes aren't moved), and a hero who ends their turn next to it gains 1 Drag. SEIZE IT: a hero next to the Eye-Well can pick it up (an action, STR check against 10 + his attack bonus); while carried it doesn't pull, but the carrier gains 1 Drag at the start of each of their turns and can't anchor (they can drop it, no action: it becomes an Eye-Well where it falls). FEED HIM HIS EYE: a carrier next to him can ram it into his mouth (an action, attack roll against his AC). Hit: he swallows his own void: 300 damage (no roll) and he is Held Down until the end of his next turn (prone, speed 0, attacks against him have advantage); the eye is back in his hand after. Miss: it falls on his square and he picks it up. While the eye is in his hand, a 3 on his d6 is Cast the Eye; while it is out, it is Call the Eye. The last lesson before Xibalba: anchor, stay out of the well, and give him back what he holds. Stays dead. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    }
  ],
  "Alfheim: The Immortal General (guardian)": [
    {
      "name": "Reaving Axe",
      "dice": "2d12",
      "range": 2,
      "target": "s",
      "text": "His heavy attack: the double-bladed great axe (one of Odi'ram's forced works) comes down on one hero up to 2 squares away. Attack roll. A parry still takes half. On a miss: nothing."
    },
    {
      "name": "Warbeast Jaws",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "The warbeast snaps at one adjacent hero in front of it. Attack roll. Can be parried. On a hit: damage and grabbed (restrained, STR check against 10 + his attack bonus as an action to break free, or an ally's hit of 100+ on the beast's head makes it let go). While a hero is grabbed, the beast's next Warbeast Jaws hits them automatically. On a miss: nothing."
    },
    {
      "name": "Furnace Edge",
      "dice": "3d8",
      "range": 2,
      "target": "a",
      "text": "Echo of Muspelheim. The axe's twin edges still glow with Odi'ram's forge-heat: he sweeps it around him, every hero within 2 squares. No attack roll: DEX save against 10 + his attack bonus for half. Can be parried (a parry still takes half, and that half is fire). Each hero who takes damage gains 1 Ember. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Warbeast Trample",
      "dice": "3d8",
      "range": 8,
      "target": "a",
      "text": "Telegraphed: the beast lowers its horned head and paws the marble (announce it and the line). Next turn he charges up to 8 squares in a straight line (3 squares wide): every hero in the path makes a DEX save against 10 + his attack bonus; fail, full damage and knocked prone; success, half damage. Dodge only, can't be parried. If the line ends on a wall or a pillar, the beast crashes into it and is stunned until the end of its next turn (attacks against him have advantage). Lure him into the stone."
    },
    {
      "name": "Golden Decree",
      "dice": "2d10",
      "range": 6,
      "target": "a",
      "text": "Golden move. He raises the axe and speaks Izat'al's decree; the Golden Wave answers. Every hero within 6 squares who can see him makes a WIS save against 10 + his attack bonus: fail, full damage and 1 Fade; success, half damage. Dodge only, can't be parried. The Hexblade takes the damage but never gains Fade. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    },
    {
      "name": "Great Tail Lash",
      "dice": "2d10",
      "range": 3,
      "target": "a",
      "text": "The beast swings its spiked tail around behind and beside it: every hero within 3 squares of its back half. STR save against 10 + his attack bonus: fail, full damage, pushed 2 squares and knocked prone; success, half damage. Can be parried (a parry still takes half and keeps you standing). Never stand behind the beast."
    },
    {
      "name": "Deathless",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Guardian of Alfheim, the gate before Izat'al's throne, for a level 9-10 party of 4: HP 2,700, AC 18, size 3, speed 8, attack +10, can't be pushed, pulled or knocked prone (except by his own stun). The Immortal General, first of Izat'al's generals: he fell in the war against the old defiers and the Wave raised him; he has ridden the same warbeast for a thousand years and no longer remembers being a man. He may know the heroes from that war (GM's choice: he greets one by a name they don't recognise). His axe, like his army's weapons, was forced from Odi'ram's anvils. Roll a d6: 1 Reaving Axe, 2 Warbeast Jaws, 3 Furnace Edge, 4 Warbeast Trample, 5 Golden Decree, 6 Great Tail Lash (a 4 right after a 4 is Reaving Axe). DEATHLESS: the Wave will not let him die while it still has souls to give him. When he drops to 0 HP, if any hero has Fade, he doesn't fall: he drinks it. He stands again with 100 HP for each Fade the heroes have in total, and every hero's Fade drops to 0 (up to 3 times a fight). If no hero has Fade when he drops to 0, he falls for good. Wake before you kill him. Mark the beast's facing (Jaws in front, Tail behind). Stays dead. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    }
  ],
  "Alfheim: Oni Colossus (kanabo, elite)": [
    {
      "name": "Kanabo Swing",
      "dice": "2d12",
      "range": 2,
      "target": "s",
      "text": "Its heavy attack: the huge spiked kanabo comes off its shoulder onto one hero up to 2 squares away. Attack roll. A parry still takes half. On a miss: nothing."
    },
    {
      "name": "Ground Pound",
      "dice": "2d10",
      "range": 2,
      "target": "a",
      "text": "It slams the kanabo into the marble. No attack roll: every hero within 2 squares makes a STR save against 10 + its attack bonus. Fail: full damage and knocked prone. Success: half damage. Dodge only, can't be parried."
    },
    {
      "name": "Thunder Studs",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Echo of Jotunheim. The kanabo's iron studs were forged to drink the Nameless King's lightning: it strikes one hero up to 2 squares away and golden lightning bursts out of the studs. Attack roll. Can be parried (a parry still takes half, and the parrying hero is Stormmarked). On a hit: damage and Stormmarked. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    },
    {
      "name": "Hollow Roar",
      "dice": "2d8",
      "range": 4,
      "target": "a",
      "text": "Golden move. Its skull-mouth opens and the Golden Wave roars out of it: every hero within 4 squares makes a WIS save against 10 + its attack bonus. Fail: full damage and 1 Fade. Success: half damage. Dodge only, can't be parried. The Hexblade takes the damage but never gains Fade. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    },
    {
      "name": "Colossus Rush",
      "dice": "2d10",
      "range": 5,
      "target": "a",
      "text": "It drops its shoulder and charges up to 5 squares in a straight line (2 squares wide). Every hero in the path makes a DEX save against 10 + its attack bonus. Fail: full damage, pushed aside 1 square and knocked prone. Success: half damage. Dodge only, can't be parried."
    },
    {
      "name": "Smells the Faded",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Oni Colossus with the kanabo, elite of Alfheim (alone, or with a pack of Immortals), for a level 9-10 party of 4: HP 1,150, AC 17, size 2, speed 6, attack +10, can't be knocked prone. One of Izat'al's oni colossi, the heaviest of her army: a giant bound to the Wave, its eyes hollow, its armour and weapon forged by Odi'ram under the whip. It doesn't remember yesterday, only orders. Roll a d6: 1 Kanabo Swing, 2 Ground Pound, 3 Thunder Studs, 4 Hollow Roar, 5 Colossus Rush, 6 Kanabo Swing. SMELLS THE FADED: the Wave that fills it can smell what it has already taken. Its attacks always go for the hero with the most Fade (ties: the nearest); with no Fade on anyone, the nearest hero. Against a Hollowed hero it has advantage, and a hit is a critical hit. Wake up and it loses your scent. Comes back after an altar rest. GM applies it. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    }
  ],
  "Alfheim: Oni Colossus (rope, elite)": [
    {
      "name": "Iron Fist",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Its light attack: a huge armoured fist into one adjacent hero. Attack roll. Can be parried. On a hit: damage and pushed 1 square. On a miss: nothing."
    },
    {
      "name": "Rope Lasso",
      "dice": "1d10",
      "range": 5,
      "target": "s",
      "text": "Void move. It throws its braided rope (spun from the sinews of Ginnungagap's failed creatures) at one hero within 5 squares. Attack roll. Dodge only. On a hit: damage, Tethered and 1 Drag. On a miss: nothing. TETHER: Rope Lasso ties one hero to it (only one at a time). A Tethered hero can't move more than 5 squares away from it, and its Haul and Living Flail only work on them. Free them: cut the rope (any hero next to the Tethered hero or the oni attacks it: AC 15, 80 HP, a cut rope is gone until it throws again), a STR check against 10 + its attack bonus as an action, or anchor (a hero anchored to a pillar, chain or anchor stone can't be hauled). When nobody is Tethered, a 3 on its d6 is Rope Lasso and a 4 is Iron Fist. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Haul",
      "dice": "2d8",
      "range": 5,
      "target": "s",
      "text": "Void move. Only on a Tethered hero (otherwise Rope Lasso). It hauls the rope hand over hand: STR save against 10 + its attack bonus. Fail: damage, pulled 3 squares toward it (to a free square next to it at most) and 1 Drag. Success: half damage, not pulled. Dodge only, can't be parried. An anchored hero takes nothing and isn't pulled. TETHER: Rope Lasso ties one hero to it (only one at a time). A Tethered hero can't move more than 5 squares away from it, and its Haul and Living Flail only work on them. Free them: cut the rope (any hero next to the Tethered hero or the oni attacks it: AC 15, 80 HP, a cut rope is gone until it throws again), a STR check against 10 + its attack bonus as an action, or anchor (a hero anchored to a pillar, chain or anchor stone can't be hauled). When nobody is Tethered, a 3 on its d6 is Rope Lasso and a 4 is Iron Fist. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Living Flail",
      "dice": "2d10",
      "range": 3,
      "target": "a",
      "text": "Only with a Tethered hero within 3 squares (otherwise Iron Fist). It whirls the Tethered hero on the rope into another hero within 3 squares of it. The Tethered hero takes the damage (no save, a STR save against 10 + its attack bonus for half if they are anchored). The other hero makes a DEX save against 10 + its attack bonus: fail, the same damage and knocked prone; success, nothing. Dodge only, can't be parried. Don't stand near your roped friend."
    },
    {
      "name": "Hollow Roar",
      "dice": "2d8",
      "range": 4,
      "target": "a",
      "text": "Golden move. Its skull-mouth opens and the Golden Wave roars out of it: every hero within 4 squares makes a WIS save against 10 + its attack bonus. Fail: full damage and 1 Fade. Success: half damage. Dodge only, can't be parried. The Hexblade takes the damage but never gains Fade. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    },
    {
      "name": "Tether",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Oni Colossus with the rope, elite of Alfheim (often paired with the kanabo Colossus: one ropes, the other smashes), for a level 9-10 party of 4: HP 1,050, AC 16, size 2, speed 6, attack +10, can't be knocked prone. One of Izat'al's oni colossi, the heaviest of her army: a giant bound to the Wave, its eyes hollow, its armour and weapon forged by Odi'ram under the whip. It doesn't remember yesterday, only orders. Roll a d6: 1 Iron Fist, 2 Rope Lasso, 3 Haul, 4 Living Flail, 5 Hollow Roar, 6 Iron Fist. TETHER: Rope Lasso ties one hero to it (only one at a time). A Tethered hero can't move more than 5 squares away from it, and its Haul and Living Flail only work on them. Free them: cut the rope (any hero next to the Tethered hero or the oni attacks it: AC 15, 80 HP, a cut rope is gone until it throws again), a STR check against 10 + its attack bonus as an action, or anchor (a hero anchored to a pillar, chain or anchor stone can't be hauled). When nobody is Tethered, a 3 on its d6 is Rope Lasso and a 4 is Iron Fist. Comes back after an altar rest. GM applies it. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    }
  ],
  "Alfheim: Immortal Vanguard (axe)": [
    {
      "name": "Riding Axe Chop",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "Its heavy attack: the rider chops down with his broad axe at one adjacent hero. Attack roll. A parry still takes half. On a miss: nothing."
    },
    {
      "name": "Boar Charge",
      "dice": "2d10",
      "range": 9,
      "target": "a",
      "text": "Its boar lowers its masked head and charges up to 9 squares in a straight line, through heroes. Every hero in the path makes a DEX save against 10 + its attack bonus. Fail: full damage and knocked prone. Success: half damage. Dodge only, can't be parried. It ends its move past the last hero. Counts as 4+ squares for Momentum. MOMENTUM: a war boar is only deadly at speed. If it moved 4 or more squares in a straight line this turn before attacking, the attack deals 1d10 more and the target is pushed 1 square. HEMMED IN: if it starts its turn with no straight 4-square lane open (heroes, walls, pillars, columns or difficult terrain block every lane), it can't use Boar Charge or its charge move (roll again on a 2 or 4; Tusk Gore instead), and attacks against it have advantage until its next turn. GRAB THE TUSKS: a hero next to the boar can seize its tusks (an action, STR check against 10 + its attack bonus): it can't move on its next turn. Hem them in, and they are just a rider on a pig."
    },
    {
      "name": "Tusk Gore",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "The boar jerks its tusks up into one adjacent hero. Attack roll. Can be parried. On a hit: damage, and with Momentum the hero is also knocked prone. On a miss: nothing."
    },
    {
      "name": "Passing Cleave",
      "dice": "2d8",
      "range": 8,
      "target": "a",
      "text": "It rides up to 8 squares (around heroes, not through them) and the rider swings the axe low at every hero it passes next to (each hero once). DEX save against 10 + its attack bonus for each: fail, full damage; success, half. Can be parried (a parry still takes half). It ends its move where it chooses. If it rode 4+ squares in a straight line, the first hero takes Momentum's 1d10 more."
    },
    {
      "name": "Momentum",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Immortal Vanguard with the axe, normal enemy of Alfheim (packs of 2-3, mixed weapons), for a level 9-10 party of 4: HP 580, AC 16, size 2, speed 9, attack +10. Immortal Vanguard, Izat'al's boar cavalry: hollow-eyed riders on black war boars in steel masks and red barding. The riders never speak and don't remember yesterday's patrol; only the boars still squeal, the last living fear in the golden city. Their weapons came from Odi'ram's anvils. Roll a d6: 1 Riding Axe Chop, 2 Boar Charge, 3 Tusk Gore, 4 Passing Cleave, 5 Boar Charge, 6 Riding Axe Chop. MOMENTUM: a war boar is only deadly at speed. If it moved 4 or more squares in a straight line this turn before attacking, the attack deals 1d10 more and the target is pushed 1 square. HEMMED IN: if it starts its turn with no straight 4-square lane open (heroes, walls, pillars, columns or difficult terrain block every lane), it can't use Boar Charge or its charge move (roll again on a 2 or 4; Tusk Gore instead), and attacks against it have advantage until its next turn. GRAB THE TUSKS: a hero next to the boar can seize its tusks (an action, STR check against 10 + its attack bonus): it can't move on its next turn. Hem them in, and they are just a rider on a pig. Comes back after an altar rest. GM applies it."
    }
  ],
  "Alfheim: Immortal Vanguard (spear and shield)": [
    {
      "name": "Boarback Thrust",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: the rider thrusts his long spear at one hero up to 2 squares away. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Couched Lance",
      "dice": "3d10",
      "range": 9,
      "target": "s",
      "text": "Charge move. It couches the spear behind the round shield and rides straight at one hero up to 9 squares away (it needs a straight lane of 4+ squares: if hemmed in, Boarback Thrust instead). Attack roll. Dodge only (too much weight behind it to parry). On a hit: damage, Momentum's 1d10 more, and pushed 2 squares and knocked prone. On a miss: it rides 2 squares past them."
    },
    {
      "name": "Tusk Gore",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "The boar jerks its tusks up into one adjacent hero. Attack roll. Can be parried. On a hit: damage, and with Momentum the hero is also knocked prone. On a miss: nothing."
    },
    {
      "name": "Shield Ram",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "It drives the boar's shoulder and the rider's round shield into one adjacent hero. Attack roll. Can be parried. On a hit: damage and pushed 2 squares (into a wall or pillar: 1d12 more). On a miss: nothing. It uses it to clear a lane for its charge."
    },
    {
      "name": "Boar Charge",
      "dice": "2d10",
      "range": 9,
      "target": "a",
      "text": "Its boar lowers its masked head and charges up to 9 squares in a straight line, through heroes. Every hero in the path makes a DEX save against 10 + its attack bonus. Fail: full damage and knocked prone. Success: half damage. Dodge only, can't be parried. It ends its move past the last hero. Counts as 4+ squares for Momentum. MOMENTUM: a war boar is only deadly at speed. If it moved 4 or more squares in a straight line this turn before attacking, the attack deals 1d10 more and the target is pushed 1 square. HEMMED IN: if it starts its turn with no straight 4-square lane open (heroes, walls, pillars, columns or difficult terrain block every lane), it can't use Boar Charge or its charge move (roll again on a 2 or 4; Tusk Gore instead), and attacks against it have advantage until its next turn. GRAB THE TUSKS: a hero next to the boar can seize its tusks (an action, STR check against 10 + its attack bonus): it can't move on its next turn. Hem them in, and they are just a rider on a pig."
    },
    {
      "name": "Momentum",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Immortal Vanguard with the spear and shield, normal enemy of Alfheim (packs of 2-3, mixed weapons), for a level 9-10 party of 4: HP 540, AC 17, size 2, speed 9, attack +10. Immortal Vanguard, Izat'al's boar cavalry: hollow-eyed riders on black war boars in steel masks and red barding. The riders never speak and don't remember yesterday's patrol; only the boars still squeal, the last living fear in the golden city. Their weapons came from Odi'ram's anvils. Roll a d6: 1 Boarback Thrust, 2 Couched Lance, 3 Tusk Gore, 4 Shield Ram, 5 Boar Charge, 6 Boarback Thrust. MOMENTUM: a war boar is only deadly at speed. If it moved 4 or more squares in a straight line this turn before attacking, the attack deals 1d10 more and the target is pushed 1 square. HEMMED IN: if it starts its turn with no straight 4-square lane open (heroes, walls, pillars, columns or difficult terrain block every lane), it can't use Boar Charge or its charge move (roll again on a 2 or 4; Tusk Gore instead), and attacks against it have advantage until its next turn. GRAB THE TUSKS: a hero next to the boar can seize its tusks (an action, STR check against 10 + its attack bonus): it can't move on its next turn. Hem them in, and they are just a rider on a pig. Comes back after an altar rest. GM applies it."
    }
  ],
  "Alfheim: Immortal Vanguard (bow)": [
    {
      "name": "Galloping Shot",
      "dice": "2d8",
      "range": 12,
      "target": "s",
      "text": "Its light attack: the rider shoots from the saddle at one hero up to 12 squares away, before or after moving. Attack roll. Can be parried (a beaten parry knocks the arrow aside). On a miss: nothing."
    },
    {
      "name": "Gilded Arrow",
      "dice": "2d8",
      "range": 12,
      "target": "s",
      "text": "Golden move. An arrow dipped in the Wave's gold, aimed at one hero up to 12 squares away. Attack roll. Can be parried (a parry still takes half, and gives no Fade). On a hit: damage and 1 Fade. The Hexblade takes the damage but never gains Fade. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    },
    {
      "name": "Tusk Gore",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "The boar jerks its tusks up into one adjacent hero. Attack roll. Can be parried. On a hit: damage, and with Momentum the hero is also knocked prone. On a miss: nothing."
    },
    {
      "name": "Riding Volley",
      "dice": "1d10",
      "range": 12,
      "target": "a",
      "text": "It rides up to its speed and looses two arrows during the ride, at one or two heroes up to 12 squares away. Attack roll for each. Can be parried. On a hit: damage. It likes to end the ride 6+ squares away from every hero."
    },
    {
      "name": "Boar Charge",
      "dice": "2d10",
      "range": 9,
      "target": "a",
      "text": "Its boar lowers its masked head and charges up to 9 squares in a straight line, through heroes. Every hero in the path makes a DEX save against 10 + its attack bonus. Fail: full damage and knocked prone. Success: half damage. Dodge only, can't be parried. It ends its move past the last hero. Counts as 4+ squares for Momentum. MOMENTUM: a war boar is only deadly at speed. If it moved 4 or more squares in a straight line this turn before attacking, the attack deals 1d10 more and the target is pushed 1 square. HEMMED IN: if it starts its turn with no straight 4-square lane open (heroes, walls, pillars, columns or difficult terrain block every lane), it can't use Boar Charge or its charge move (roll again on a 2 or 4; Tusk Gore instead), and attacks against it have advantage until its next turn. GRAB THE TUSKS: a hero next to the boar can seize its tusks (an action, STR check against 10 + its attack bonus): it can't move on its next turn. Hem them in, and they are just a rider on a pig."
    },
    {
      "name": "Momentum",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Immortal Vanguard with the bow, normal enemy of Alfheim (packs of 2-3, mixed weapons), for a level 9-10 party of 4: HP 480, AC 15, size 2, speed 9, attack +10. Immortal Vanguard, Izat'al's boar cavalry: hollow-eyed riders on black war boars in steel masks and red barding. The riders never speak and don't remember yesterday's patrol; only the boars still squeal, the last living fear in the golden city. Their weapons came from Odi'ram's anvils. Roll a d6: 1 Galloping Shot, 2 Gilded Arrow, 3 Riding Volley, 4 Tusk Gore (Galloping Shot if no hero is adjacent), 5 Boar Charge, 6 Gilded Arrow. MOMENTUM: a war boar is only deadly at speed. If it moved 4 or more squares in a straight line this turn before attacking, the attack deals 1d10 more and the target is pushed 1 square. HEMMED IN: if it starts its turn with no straight 4-square lane open (heroes, walls, pillars, columns or difficult terrain block every lane), it can't use Boar Charge or its charge move (roll again on a 2 or 4; Tusk Gore instead), and attacks against it have advantage until its next turn. GRAB THE TUSKS: a hero next to the boar can seize its tusks (an action, STR check against 10 + its attack bonus): it can't move on its next turn. Hem them in, and they are just a rider on a pig. It keeps its distance: it never ends its turn next to a hero if it can help it. Comes back after an altar rest. GM applies it."
    }
  ],
  "Alfheim: Immortal Shieldbearer": [
    {
      "name": "Immortal Cut",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Its light attack: a short broad sword (or axe) cuts out from beside the shield at one adjacent hero. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Rim Strike",
      "dice": "1d10",
      "range": 1,
      "target": "s",
      "text": "It smashes the iron rim of its shield into one adjacent hero. Attack roll. Can be parried. On a hit: damage and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing."
    },
    {
      "name": "Locked Shields",
      "dice": "0",
      "range": 1,
      "target": "a",
      "text": "No damage. Only next to another Shieldbearer (otherwise Immortal Cut). Both lock shields until its next turn: their front AC rises to 20, heroes can't move through or past the line, and ranged attacks against Immortals behind the line have disadvantage. A hero who hits one of them from the side or back breaks the lock at once. SHIELD FRONT: its round shield faces the hero it last attacked (mark its facing). Attacks from its front have AC 18; from its sides or back, AC 14. Two Shieldbearers side by side can Lock Shields. Get around the wall."
    },
    {
      "name": "Overhead Hack",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "Its heavy attack: it raises the blade over the shield and hacks down on one adjacent hero. Attack roll. A parry still takes half. On a hit or a miss, its shield is up and out of line: until its next turn its front AC is 14 too."
    },
    {
      "name": "Shield Front",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Immortal Shieldbearer (sword or axe with a round shield), normal enemy (in lines of 2-4) of Alfheim, for a level 9-10 party of 4: HP 560, AC 18 front / 14 sides and back, size 1, speed 6, attack +10. Unchained Immortals, Izat'al's foot soldiers: horned steel helms, fur mantles, hollow eyes. They march her golden streets in perfect step, never speak and don't remember yesterday's battle, so every fight is their first. Their weapons came from Odi'ram's anvils. Roll a d6: 1 Immortal Cut, 2 Rim Strike, 3 Locked Shields, 4 Overhead Hack, 5 Immortal Cut, 6 Rim Strike. SHIELD FRONT: its round shield faces the hero it last attacked (mark its facing). Attacks from its front have AC 18; from its sides or back, AC 14. Two Shieldbearers side by side can Lock Shields. Get around the wall. Comes back after an altar rest. GM applies it."
    }
  ],
  "Alfheim: Immortal Reaver": [
    {
      "name": "Halberd Thrust",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Its light attack: it thrusts the long double axe-halberd (or spear) at one hero up to 2 squares away. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Reaver's Arc",
      "dice": "2d10",
      "range": 2,
      "target": "a",
      "text": "It spins the axe-halberd in a full circle: every hero within 2 squares. No attack roll: DEX save against 10 + its attack bonus for half. Can be parried (a parry still takes half). OVERCOMMIT: its two-handed weapon is heavy and it swings for the kill. After Reaver's Arc or Crushing Overhead (hit or miss) it is Overcommitted until its next turn: AC 11 and no reactions. Bait the big swing, then punish."
    },
    {
      "name": "Halberd Hook",
      "dice": "1d10",
      "range": 2,
      "target": "s",
      "text": "It hooks one hero up to 2 squares away with the back spike. Attack roll. Dodge only. On a hit: damage, pulled 1 square toward it and a STR save against 10 + its attack bonus or knocked prone. On a miss: nothing."
    },
    {
      "name": "Crushing Overhead",
      "dice": "3d8",
      "range": 2,
      "target": "s",
      "text": "Its heavy attack: it lifts the axe-halberd high and brings it down on one hero up to 2 squares away (a prone hero first). Attack roll. A parry still takes half. OVERCOMMIT: its two-handed weapon is heavy and it swings for the kill. After Reaver's Arc or Crushing Overhead (hit or miss) it is Overcommitted until its next turn: AC 11 and no reactions. Bait the big swing, then punish."
    },
    {
      "name": "Overcommit",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Immortal Reaver (double axe-halberd, great axe or spear), normal enemy (1-2 behind the shield line) of Alfheim, for a level 9-10 party of 4: HP 520, AC 15, size 1, speed 6, attack +10. Unchained Immortals, Izat'al's foot soldiers: horned steel helms, fur mantles, hollow eyes. They march her golden streets in perfect step, never speak and don't remember yesterday's battle, so every fight is their first. Their weapons came from Odi'ram's anvils. Roll a d6: 1 Halberd Thrust, 2 Reaver's Arc, 3 Halberd Hook, 4 Crushing Overhead, 5 Halberd Thrust, 6 Reaver's Arc. OVERCOMMIT: its two-handed weapon is heavy and it swings for the kill. After Reaver's Arc or Crushing Overhead (hit or miss) it is Overcommitted until its next turn: AC 11 and no reactions. Bait the big swing, then punish. Comes back after an altar rest. GM applies it."
    }
  ],
  "Alfheim: Immortal Archer": [
    {
      "name": "Immortal Shot",
      "dice": "2d8",
      "range": 15,
      "target": "s",
      "text": "Its light attack: one arrow from the heavy horn bow at the marked hero up to 15 squares away. Attack roll. Can be parried (a beaten parry knocks the arrow aside). On a miss: nothing."
    },
    {
      "name": "Gilded Arrow",
      "dice": "2d8",
      "range": 12,
      "target": "s",
      "text": "Golden move. An arrow dipped in the Wave's gold, aimed at one hero up to 12 squares away. Attack roll. Can be parried (a parry still takes half, and gives no Fade). On a hit: damage and 1 Fade. The Hexblade takes the damage but never gains Fade. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    },
    {
      "name": "Staking Shot",
      "dice": "1d10",
      "range": 15,
      "target": "s",
      "text": "It shoots for the feet of the marked hero up to 15 squares away. Attack roll. Can be parried. On a hit: damage and the foot is pinned to the marble: speed 0 until the arrow is pulled out (an action, theirs or an ally's next to them). On a miss: nothing."
    },
    {
      "name": "Arrow Rain",
      "dice": "2d8",
      "range": 15,
      "target": "a",
      "text": "It shoots high into the golden sky: a 3x3 area up to 15 squares away (around the marked hero, or where it last saw a hero hide). No attack roll: DEX save against 10 + its attack bonus for half. Dodge only. Works over walls and around columns: cover doesn't help."
    },
    {
      "name": "Volley Order",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Immortal Archer (heavy horn bow), normal enemy (2-3 at the back) of Alfheim, for a level 9-10 party of 4: HP 460, AC 14, size 1, speed 6, attack +10. Unchained Immortals, Izat'al's foot soldiers: horned steel helms, fur mantles, hollow eyes. They march her golden streets in perfect step, never speak and don't remember yesterday's battle, so every fight is their first. Their weapons came from Odi'ram's anvils. Roll a d6: 1 Immortal Shot, 2 Gilded Arrow, 3 Staking Shot, 4 Arrow Rain, 5 Immortal Shot, 6 Gilded Arrow. VOLLEY ORDER: all Immortal Archers in a fight act on the same initiative count and shoot at the same hero: the one nearest to any other Immortal (announce the marked hero at the start of the round). A hero behind full cover (a column, a wall, a doorway) can't be marked: they pick the next nearest. Arrow Rain doesn't need sight. Use the columns. It steps back to stay 6+ squares from every hero when it can. Comes back after an altar rest. GM applies it."
    }
  ],
  "Alfheim: Immortal War Drummer (elite)": [
    {
      "name": "Mallet Blow",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Its light attack: he swings the heavy drum mallet at one adjacent hero. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Golden Beat",
      "dice": "2d8",
      "range": 6,
      "target": "a",
      "text": "Golden move. Only while the drum stands. He strikes the drum once with all his weight and the Golden Wave answers in a ring: every hero within 6 squares of the drum makes a WIS save against 10 + his attack bonus. Fail: full damage and 1 Fade. Success: half damage. Dodge only, can't be parried. The Hexblade takes the damage but never gains Fade. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember. WAR DRUM: the drum stands beside him on its frame (mark it: AC 13, 200 HP). While the drum stands and he drummed on his last turn (Battle Rhythm or Golden Beat), every Immortal soldier within 8 squares (Shieldbearers, Reavers, Archers, Vanguard and Oni Colossi; not the General) has +2 to hit and +2 squares of speed, and each Fade they give heals them 100 HP instead of 50. BREAK THE RHYTHM: a hit of 100+ damage on him stops the beat until his next turn. SMASH THE DRUM: at 0 HP the drum is broken for the fight: the beat is gone for good, and Battle Rhythm and Golden Beat become Mallet Blow. Kill the drum first."
    },
    {
      "name": "Battle Rhythm",
      "dice": "0",
      "range": 8,
      "target": "a",
      "text": "No damage. Only while the drum stands. He beats the march: every Immortal within 8 squares of the drum moves up to 3 squares at once (no attack), and Shieldbearers who end next to each other lock shields (as Locked Shields). WAR DRUM: the drum stands beside him on its frame (mark it: AC 13, 200 HP). While the drum stands and he drummed on his last turn (Battle Rhythm or Golden Beat), every Immortal soldier within 8 squares (Shieldbearers, Reavers, Archers, Vanguard and Oni Colossi; not the General) has +2 to hit and +2 squares of speed, and each Fade they give heals them 100 HP instead of 50. BREAK THE RHYTHM: a hit of 100+ damage on him stops the beat until his next turn. SMASH THE DRUM: at 0 HP the drum is broken for the fight: the beat is gone for good, and Battle Rhythm and Golden Beat become Mallet Blow. Kill the drum first."
    },
    {
      "name": "War Drum",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Immortal War Drummer (the great drum on its frame), elite (one per army, behind the lines) of Alfheim, for a level 9-10 party of 4: HP 950, AC 15, size 2, speed 3, attack +10. Unchained Immortals, Izat'al's foot soldiers: horned steel helms, fur mantles, hollow eyes. They march her golden streets in perfect step, never speak and don't remember yesterday's battle, so every fight is their first. Their weapons came from Odi'ram's anvils. Roll a d6: 1 Battle Rhythm, 2 Golden Beat, 3 Mallet Blow, 4 Golden Beat, 5 Battle Rhythm, 6 Mallet Blow. WAR DRUM: the drum stands beside him on its frame (mark it: AC 13, 200 HP). While the drum stands and he drummed on his last turn (Battle Rhythm or Golden Beat), every Immortal soldier within 8 squares (Shieldbearers, Reavers, Archers, Vanguard and Oni Colossi; not the General) has +2 to hit and +2 squares of speed, and each Fade they give heals them 100 HP instead of 50. BREAK THE RHYTHM: a hit of 100+ damage on him stops the beat until his next turn. SMASH THE DRUM: at 0 HP the drum is broken for the fight: the beat is gone for good, and Battle Rhythm and Golden Beat become Mallet Blow. Kill the drum first. He doesn't leave the drum while it stands. Comes back after an altar rest. GM applies it."
    }
  ],
  "Alfheim: Immortal Captain (elite)": [
    {
      "name": "Captain's Cut",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "His light attack: a heavy broadsword cut at one adjacent hero. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "Shield Charge",
      "dice": "2d8",
      "range": 4,
      "target": "s",
      "text": "He charges up to 4 squares behind his shield into one hero. Attack roll. Can be parried (a beaten parry stops him in front of you). On a hit: damage, pushed 2 squares and a STR save against 10 + his attack bonus or knocked prone. On a miss: he stops next to them."
    },
    {
      "name": "Withered Edge",
      "dice": "2d10",
      "range": 1,
      "target": "s",
      "text": "Echo of Vanaheim. His blade was tempered in Kernunos's withered grove, the price of the deal Izat'al made. Attack roll vs one adjacent hero. Can be parried (a parry still takes half, and no rot). On a hit: damage and the hero is Rotting. Rotting (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away."
    },
    {
      "name": "Command: Strike",
      "dice": "0",
      "range": 8,
      "target": "a",
      "text": "No damage. He points his sword: up to two Immortal soldiers within 8 squares of him make their light attack at once (Immortal Cut, Halberd Thrust or Immortal Shot), on any hero they can reach."
    },
    {
      "name": "Golden Oath",
      "dice": "2d8",
      "range": 4,
      "target": "a",
      "text": "Golden move. He raises his sword in Izat'al's oath and the Golden Wave answers: every hero within 4 squares makes a WIS save against 10 + his attack bonus. Fail: full damage and 1 Fade. Success: half damage. Dodge only, can't be parried. The Hexblade takes the damage but never gains Fade. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    },
    {
      "name": "Ranks Unbroken",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Immortal Captain (sword and shield, the one on the rocky base), elite of Alfheim (one per army, in the front line), for a level 9-10 party of 4: HP 1,100, AC 18, size 1, speed 6, attack +10. The only Immortal still allowed a voice: he barks Izat'al's orders, and his men march to them. He doesn't remember yesterday's battle either; he only knows he has always won. Roll a d6: 1 Captain's Cut, 2 Shield Charge, 3 Withered Edge, 4 Command: Strike, 5 Golden Oath, 6 Captain's Cut. RANKS UNBROKEN: Immortals are not allowed to stay dead while their captain stands. At the start of each of his turns, every Immortal soldier (Shieldbearer, Reaver, Archer) that fell since his last turn within 8 squares of him stands back up on its square with 150 HP (each soldier only once per fight). A body with a hero standing on it or next to it at that moment stays down. When he dies, no one rises again. Kill the captain, or stand on the dead. Comes back after an altar rest. GM applies it."
    }
  ],
  "Alfheim: Draconian Slayer (elite)": [
    {
      "name": "Slayer's Axe",
      "dice": "2d12",
      "range": 1,
      "target": "s",
      "text": "Its heavy attack: the double-bladed axe at one adjacent hero (its Prey first). Attack roll. A parry still takes half. On its Prey: 1d10 more. On a miss: nothing."
    },
    {
      "name": "Haft Smash",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Its light attack: it rams the axe's iron-shod haft into one adjacent hero. Attack roll. Can be parried. On a hit: damage and pushed 1 square. On a miss: nothing."
    },
    {
      "name": "Wing Leap",
      "dice": "2d10",
      "range": 6,
      "target": "s",
      "text": "Its torn wings can't carry it into the sky any more, but one beat throws it 6 squares onto its Prey (or the nearest hero). Attack roll. Dodge only. On a hit: damage and a STR save against 10 + its attack bonus or knocked prone. On a miss: it lands next to them anyway."
    },
    {
      "name": "Scorching Breath",
      "dice": "3d8",
      "range": 4,
      "target": "a",
      "text": "Echo of Muspelheim: one of her heads was fire, and its blood remembers. A 4-square cone of red fire. No attack roll: DEX save against 10 + its attack bonus for half. Dodge only, can't be parried. Each hero who takes damage gains 1 Ember. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst."
    },
    {
      "name": "Barbed Tail Whip",
      "dice": "2d8",
      "range": 2,
      "target": "a",
      "text": "Its barbed tail whips around it: every hero within 2 squares behind or beside it. STR save against 10 + its attack bonus: fail, full damage and knocked prone; success, half damage. Can be parried (a parry still takes half)."
    },
    {
      "name": "Trophy Hunter",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Draconian Slayer, elite of Alfheim (Izat'al's draconic chosen, closest to her by blood; often with Immortals), for a level 9-10 party of 4: HP 1,150, AC 17, size 2, speed 7, attack +10. Born from her blood in the palace hatcheries, it hunts those she names and wears their skulls; its wings were torn so it could never fly higher than its queen. It remembers every kill: the Wave never takes her chosen's memories. Roll a d6: 1 Slayer's Axe, 2 Haft Smash, 3 Wing Leap, 4 Scorching Breath, 5 Barbed Tail Whip, 6 Slayer's Axe. TROPHY HUNTER: at the start of the fight it names its Prey: the hero with the highest max HP. Every Slayer's Axe on its Prey deals 1d10 more, and it always moves toward its Prey. It accepts a challenge: a hero who lands a critical hit on it, or deals 150+ damage in one hit, becomes the Prey at once. If it drops its Prey to 0 HP it takes a trophy (a lock of hair, a buckle): it heals 200 HP and names a new Prey. Choose who it hunts: let your toughest hero take the challenge. GOLDEN DEATH (every Draconian, Izat'al's chosen by blood): a drop of her blood runs in its veins. When it dies, its body bursts into molten gold: every hero within 1 square makes a DEX save against 10 + its attack bonus; fail, 2d6 and 1 Fade; success, nothing. Dodge only. The gold sets where it fell: that square is difficult terrain for the rest of the fight. Finish them from a step away. Comes back after an altar rest. GM applies it. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    }
  ],
  "Alfheim: Draconian General (mini-boss)": [
    {
      "name": "Heir's Mace",
      "dice": "2d12",
      "range": 2,
      "target": "s",
      "text": "His heavy attack: the long flanged mace, wreathed in this turn's tell, at one hero up to 2 squares away. Attack roll. A parry still takes half (and the parrying hero still gets this turn's tell effect). On a miss: nothing. THE HEIR'S TELL: at the start of each of his turns he rolls a d4 in the open and his mace takes one of the dead guardians' powers for that turn (announce it): 1 rot (green), 2 storm (gold lightning), 3 fire (red), 4 void (black). Heir's Mace and Wingbeat Gale carry it: on rot, a hero who takes damage is Rotting; on storm, Stormmarked; on fire, the damage is fire and they gain 1 Ember; on void, they gain 1 Drag. Read the tell and get ready: spread out for storm, anchor for void, scrape the rot, cool your Embers. It is a small taste of what Izat'al does with all of them at once. ROTTING (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Wingbeat Gale",
      "dice": "2d8",
      "range": 4,
      "target": "a",
      "text": "He beats his great wings once and the tell rides the wind: a 4-square cone. No attack roll: STR save against 10 + his attack bonus. Fail: full damage, pushed 2 squares and this turn's tell effect. Success: half damage, not pushed, no tell effect. Dodge only, can't be parried. An anchored hero isn't pushed. THE HEIR'S TELL: at the start of each of his turns he rolls a d4 in the open and his mace takes one of the dead guardians' powers for that turn (announce it): 1 rot (green), 2 storm (gold lightning), 3 fire (red), 4 void (black). Heir's Mace and Wingbeat Gale carry it: on rot, a hero who takes damage is Rotting; on storm, Stormmarked; on fire, the damage is fire and they gain 1 Ember; on void, they gain 1 Drag. Read the tell and get ready: spread out for storm, anchor for void, scrape the rot, cool your Embers. It is a small taste of what Izat'al does with all of them at once. ROTTING (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Diving Smash",
      "dice": "3d8",
      "range": 10,
      "target": "a",
      "text": "He takes to the air (out of reach of melee) and lands on a square up to 10 squares away at the end of the same turn, the mace first: every hero within 1 square of where he lands makes a DEX save against 10 + his attack bonus. Fail: full damage and knocked prone. Success: half damage. Dodge only. He lands next to the hero furthest from him, if he can."
    },
    {
      "name": "Dominion Roar",
      "dice": "2d8",
      "range": 6,
      "target": "a",
      "text": "Golden move. His horned head roars with his queen's voice and the Golden Wave answers: every hero within 6 squares makes a WIS save against 10 + his attack bonus. Fail: full damage and 1 Fade. Success: half damage. Dodge only, can't be parried. The Hexblade takes the damage but never gains Fade. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    },
    {
      "name": "Talon Rake",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "His light attack: the claws of his free hand rake one adjacent hero. Attack roll. Can be parried. On a miss: nothing."
    },
    {
      "name": "The Heir's Tell",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss of Alfheim (the palace gardens or the hatcheries, with 1-2 Draconians at his side), for a level 9-10 party of 4: HP 2,100, AC 18, size 2, speed 7, flies 10, attack +10. The Draconian General, first of Izat'al's chosen by blood, the closest thing she has to an heir: she let him taste each guardian's power as they fell, and he wears it like a crown. He remembers everything, and he is loyal to the end. Roll a d6: 1 Heir's Mace, 2 Wingbeat Gale, 3 Diving Smash, 4 Dominion Roar, 5 Talon Rake, 6 Heir's Mace (a 3 right after a 3 is Heir's Mace). THE HEIR'S TELL: at the start of each of his turns he rolls a d4 in the open and his mace takes one of the dead guardians' powers for that turn (announce it): 1 rot (green), 2 storm (gold lightning), 3 fire (red), 4 void (black). Heir's Mace and Wingbeat Gale carry it: on rot, a hero who takes damage is Rotting; on storm, Stormmarked; on fire, the damage is fire and they gain 1 Ember; on void, they gain 1 Drag. Read the tell and get ready: spread out for storm, anchor for void, scrape the rot, cool your Embers. It is a small taste of what Izat'al does with all of them at once. GOLDEN DEATH (every Draconian, Izat'al's chosen by blood): a drop of her blood runs in its veins. When it dies, its body bursts into molten gold: every hero within 1 square makes a DEX save against 10 + its attack bonus; fail, 2d6 and 1 Fade; success, nothing. Dodge only. The gold sets where it fell: that square is difficult terrain for the rest of the fight. Finish them from a step away. Stays dead. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember. ROTTING (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm. EMBERS (Odi'ram's fire, the rule of Muspelheim): every time a hero takes fire damage (a parry's chip damage included), they gain 1 Ember. At 4 Embers they burst: they take 10% of their max HP at once (no save) and drop to 0 Embers. At the end of each round, a hero who took no fire damage that round loses 1 Ember; ending the round on a safe spot (black obsidian or water) removes 1 more. Cool down before you burst. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    }
  ],
  "Alfheim: Draconian Spellblade (elite)": [
    {
      "name": "Spellblade Cut",
      "dice": "2d10",
      "range": 2,
      "target": "s",
      "text": "Its weapon attack: the long thin curved blade at one hero up to 2 squares away. Attack roll. Can be parried. On a miss: nothing. It casts and cuts in turn: it never uses this twice in a row if a spell is on its d6."
    },
    {
      "name": "Gilded Bolt",
      "dice": "2d10",
      "range": 10,
      "target": "s",
      "text": "Golden move, a spell. A bolt of sickly gold from its open claw at one hero up to 10 squares away (a caster first). Attack roll. Can be parried (a parry still takes half, and gives no Fade). On a hit: damage and 1 Fade. Raises its Golden Ward. The Hexblade takes the damage but never gains Fade. GOLDEN WARD: every time it casts a spell (Gilded Bolt, Wave Brand or Gravity Hex), a ward of gold light closes around it (mark it). While the ward is up, any spell aimed at it, or any area spell that includes it, is turned back on the caster: they take the spell's damage and effects instead (an area spell hits only the caster), and it takes nothing. The first weapon hit on it (melee or ranged) breaks the ward, and that hit deals full damage. Casters, wait; fighters, break the ward first. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    },
    {
      "name": "Wave Brand",
      "dice": "2d8",
      "range": 3,
      "target": "a",
      "text": "Golden move, a spell. It draws the curved blade across its palm and the Wave flares from the steel: every hero within 3 squares makes a WIS save against 10 + its attack bonus. Fail: full damage and 1 Fade. Success: half damage. Dodge only, can't be parried. Raises its Golden Ward. The Hexblade takes the damage but never gains Fade. GOLDEN WARD: every time it casts a spell (Gilded Bolt, Wave Brand or Gravity Hex), a ward of gold light closes around it (mark it). While the ward is up, any spell aimed at it, or any area spell that includes it, is turned back on the caster: they take the spell's damage and effects instead (an area spell hits only the caster), and it takes nothing. The first weapon hit on it (melee or ranged) breaks the ward, and that hit deals full damage. Casters, wait; fighters, break the ward first. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    },
    {
      "name": "Wing Shroud",
      "dice": "2d10",
      "range": 8,
      "target": "s",
      "text": "It folds its wings around itself and snaps them open up to 8 squares away, next to one hero, cutting as they open. Attack roll. Dodge only (it comes out of nowhere). On a hit: damage. On a miss: it is still there. Opportunity attacks can't be made against this move."
    },
    {
      "name": "Gravity Hex",
      "dice": "2d8",
      "range": 8,
      "target": "s",
      "text": "Echo of Ginnungagap, a spell: Xibalba's pull in its claw. One hero up to 8 squares away makes a STR save against 10 + its attack bonus. Fail: damage, pulled 3 squares toward it and 1 Drag. Success: half damage, not pulled. Dodge only, can't be parried. Anchored heroes take the damage but aren't moved. Raises its Golden Ward. GOLDEN WARD: every time it casts a spell (Gilded Bolt, Wave Brand or Gravity Hex), a ward of gold light closes around it (mark it). While the ward is up, any spell aimed at it, or any area spell that includes it, is turned back on the caster: they take the spell's damage and effects instead (an area spell hits only the caster), and it takes nothing. The first weapon hit on it (melee or ranged) breaks the ward, and that hit deals full damage. Casters, wait; fighters, break the ward first. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Golden Ward",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Draconian Spellblade, elite of Alfheim (Izat'al's draconic chosen, closest to her by blood; often with Immortal Archers or another Draconian), for a level 9-10 party of 4: HP 1,000, AC 16, size 2, speed 7, flies 8, attack +10. Her court sorcerer-knights, taught her own magic in the palace: they fight with one claw on the blade and one in the spell. They remember everything. Roll a d6: 1 Spellblade Cut, 2 Gilded Bolt, 3 Wing Shroud, 4 Wave Brand, 5 Gravity Hex, 6 Spellblade Cut. GOLDEN WARD: every time it casts a spell (Gilded Bolt, Wave Brand or Gravity Hex), a ward of gold light closes around it (mark it). While the ward is up, any spell aimed at it, or any area spell that includes it, is turned back on the caster: they take the spell's damage and effects instead (an area spell hits only the caster), and it takes nothing. The first weapon hit on it (melee or ranged) breaks the ward, and that hit deals full damage. Casters, wait; fighters, break the ward first. GOLDEN DEATH (every Draconian, Izat'al's chosen by blood): a drop of her blood runs in its veins. When it dies, its body bursts into molten gold: every hero within 1 square makes a DEX save against 10 + its attack bonus; fail, 2d6 and 1 Fade; success, nothing. Dodge only. The gold sets where it fell: that square is difficult terrain for the rest of the fight. Finish them from a step away. Comes back after an altar rest. GM applies it."
    }
  ],
  "Alfheim: Draconian Terror (mini-boss)": [
    {
      "name": "Rending Claws",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Its light attack: both foreclaws rake one adjacent hero, two attack rolls with their own damage. Can be parried (a parry stops one claw; parry again for the other if you can). On a miss: nothing for that claw."
    },
    {
      "name": "Rotting Maw",
      "dice": "2d12",
      "range": 1,
      "target": "s",
      "text": "Echo of Vanaheim. Its heavy attack: the tusked jaws bite one adjacent hero (a Frightened one first); its teeth were fed on Kernunos's rotten grove. Attack roll. A parry still takes half (and no rot). On a hit: damage and the hero is Rotting. On a miss: nothing. ROTTING (Kernunos's vivid green rot): 1d6 at the start of each of their turns and no healing of any kind, for 2 turns. Rot landing on a hero who is already Rotting becomes Blight instead: 2d6 at once and disadvantage on CON saves until it ends. An ally can scrape it off (an action); any fire on them burns it away."
    },
    {
      "name": "Terror Roar",
      "dice": "2d8",
      "range": 8,
      "target": "a",
      "text": "Golden move. It roars with the Wave in its throat: every hero within 8 squares makes a WIS save against 10 + its attack bonus. Fail: full damage, 1 Fade and Frightened until the end of their next turn. Success: half damage. Dodge only, can't be parried. The Hexblade takes the damage and can be Frightened, but never gains Fade. FEEDS ON FEAR: a Frightened hero can't move closer to it and has disadvantage on attacks against it. At the start of each of its turns it heals 50 HP for each Frightened hero within 8 squares, and its attacks always go for a Frightened hero first. Fear is forgetting: a hero who Wakes (half their movement, saying aloud one thing their hero remembers, as in Fading) also stops being Frightened and can't be Frightened again until their next turn; an ally can shake them out of it (an action). Remember who you are and it starves. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    },
    {
      "name": "Downdraft",
      "dice": "2d8",
      "range": 4,
      "target": "a",
      "text": "It beats its great wings down: a 4-square cone. No attack roll: STR save against 10 + its attack bonus. Fail: full damage, pushed 2 squares and knocked prone. Success: half damage. Dodge only, can't be parried."
    },
    {
      "name": "Terror Pounce",
      "dice": "2d10",
      "range": 8,
      "target": "s",
      "text": "It leaps up to 8 squares onto one hero (a Frightened one first) and pins them. Attack roll. Dodge only. On a hit: damage, knocked prone and pinned under it (restrained) until it moves or a STR check against 10 + its attack bonus as an action frees them. On a miss: it lands next to them."
    },
    {
      "name": "Feeds on Fear",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss of Alfheim (the beast pits below the palace, where Izat'al punishes the ones who remember too much), for a level 9-10 party of 4: HP 2,000, AC 17, size 3, speed 8, flies 10, attack +10, can't be knocked prone. The Draconian Terror: a hatchling of her blood that never learned to speak, kept starving in the pits and let out on whoever she wants broken. It isn't a dragon, only what is left of one. Roll a d6: 1 Rending Claws, 2 Rotting Maw, 3 Terror Roar, 4 Downdraft, 5 Terror Pounce, 6 Rending Claws (a 3 right after a 3 is Rotting Maw). FEEDS ON FEAR: a Frightened hero can't move closer to it and has disadvantage on attacks against it. At the start of each of its turns it heals 50 HP for each Frightened hero within 8 squares, and its attacks always go for a Frightened hero first. Fear is forgetting: a hero who Wakes (half their movement, saying aloud one thing their hero remembers, as in Fading) also stops being Frightened and can't be Frightened again until their next turn; an ally can shake them out of it (an action). Remember who you are and it starves. GOLDEN DEATH (every Draconian, Izat'al's chosen by blood): a drop of her blood runs in its veins. When it dies, its body bursts into molten gold: every hero within 1 square makes a DEX save against 10 + its attack bonus; fail, 2d6 and 1 Fade; success, nothing. Dodge only. The gold sets where it fell: that square is difficult terrain for the rest of the fight. Finish them from a step away. Stays dead. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    }
  ],
  "Alfheim: Draconian Stalker (elite)": [
    {
      "name": "Fang and Blade",
      "dice": "1d12",
      "range": 1,
      "target": "s",
      "text": "Its light attack: the curved sword and the long dagger cut one adjacent hero, two attack rolls with their own damage. Can be parried (a parry stops one blade; parry again for the other if you can). On a miss: nothing for that blade."
    },
    {
      "name": "Shadowstrike",
      "dice": "4d8",
      "range": 8,
      "target": "s",
      "text": "Only while hidden In the Shade (otherwise Fang and Blade). It bursts out of the shadow onto one hero within 8 squares and drives both blades in. Attack roll with advantage. Dodge only. On a hit: damage. On a miss: half damage anyway (it was too close). It is revealed either way. WEARING A FACE: before a fight it walks among Izat'al's peaceful citizens under a hooded robe, one face among many (put it on the map as one of the citizen tokens; only the GM knows which). THE TELL: the citizens don't remember yesterday; it does. A hero who asks a citizen about yesterday gets a blank smile from a real one, and an answer from the Stalker (it can't help itself: it is proud of remembering). Unmasked, it attacks. IN THE SHADE: Alfheim's only shadows lie under arches, columns, banners and awnings (mark them). Into the Shade hides it in one of them (the GM notes which). While hidden it can't be targeted; a hero who steps into that shadow, lights it (a torch or a light spell, an action), or catches it in an area attack finds it at once. Its next attack from the shade is Shadowstrike. Light the shadows and stay out of them."
    },
    {
      "name": "Into the Shade",
      "dice": "0",
      "range": 6,
      "target": "a",
      "text": "No damage. It throws its cloak and is gone: it moves up to 6 squares (no opportunity attacks against it) into a shadow square and hides there (the GM notes which; take its token off the map). Only if a shadow square is within 6 squares and not lit; otherwise Fang and Blade. WEARING A FACE: before a fight it walks among Izat'al's peaceful citizens under a hooded robe, one face among many (put it on the map as one of the citizen tokens; only the GM knows which). THE TELL: the citizens don't remember yesterday; it does. A hero who asks a citizen about yesterday gets a blank smile from a real one, and an answer from the Stalker (it can't help itself: it is proud of remembering). Unmasked, it attacks. IN THE SHADE: Alfheim's only shadows lie under arches, columns, banners and awnings (mark them). Into the Shade hides it in one of them (the GM notes which). While hidden it can't be targeted; a hero who steps into that shadow, lights it (a torch or a light spell, an action), or catches it in an area attack finds it at once. Its next attack from the shade is Shadowstrike. Light the shadows and stay out of them."
    },
    {
      "name": "Stormglass Dagger",
      "dice": "2d8",
      "range": 8,
      "target": "s",
      "text": "Echo of Jotunheim. It throws a dagger forged of storm-glass from the giants' mountains at one hero up to 8 squares away; golden lightning bursts from it on impact. Attack roll. Can be parried (a parry still takes half, and the parrying hero is Stormmarked). On a hit: damage and Stormmarked. STORMMARKED (the Nameless King's golden lightning): for 2 turns the hero glows gold; golden lightning has advantage against them and they have disadvantage on saves against it. Lightning that hits a hero who is already Stormmarked makes them Thunderstruck instead: 2d6 more at once, and the bolt jumps to every hero within 1 square of them (they take the same 2d6 and become Stormmarked). Grounding clears it: kneel on bare stone (half your movement), or an ally grounds them (an action). Spread out in the storm."
    },
    {
      "name": "Golden Whisper",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "Golden move. From behind, it whispers in one adjacent hero's ear the name they had before the capture, and the Wave pours in after it. WIS save against 10 + its attack bonus. Fail: full damage, 1 Fade and they can't take reactions until the end of their next turn. Success: half damage. Can't be parried or dodged. The Hexblade takes the damage but never gains Fade (and hears nothing it recognises). FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    },
    {
      "name": "Wearing a Face",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "Passive, no action (never rolled). Draconian Stalker, elite of Alfheim (Izat'al's draconic chosen, closest to her by blood; alone among the citizens, or with Immortals), for a level 9-10 party of 4: HP 900, AC 17, size 1, speed 8, glides 6 (cloak-wings), attack +10. Her eyes in the golden city: it watches for anyone who remembers, and it remembers everything itself. Roll a d6: 1 Fang and Blade, 2 Shadowstrike (Into the Shade if not hidden), 3 Into the Shade, 4 Stormglass Dagger, 5 Golden Whisper, 6 Fang and Blade. WEARING A FACE: before a fight it walks among Izat'al's peaceful citizens under a hooded robe, one face among many (put it on the map as one of the citizen tokens; only the GM knows which). THE TELL: the citizens don't remember yesterday; it does. A hero who asks a citizen about yesterday gets a blank smile from a real one, and an answer from the Stalker (it can't help itself: it is proud of remembering). Unmasked, it attacks. IN THE SHADE: Alfheim's only shadows lie under arches, columns, banners and awnings (mark them). Into the Shade hides it in one of them (the GM notes which). While hidden it can't be targeted; a hero who steps into that shadow, lights it (a torch or a light spell, an action), or catches it in an area attack finds it at once. Its next attack from the shade is Shadowstrike. Light the shadows and stay out of them. GOLDEN DEATH (every Draconian, Izat'al's chosen by blood): a drop of her blood runs in its veins. When it dies, its body bursts into molten gold: every hero within 1 square makes a DEX save against 10 + its attack bonus; fail, 2d6 and 1 Fade; success, nothing. Dodge only. The gold sets where it fell: that square is difficult terrain for the rest of the fight. Finish them from a step away. Comes back after an altar rest. GM applies it."
    }
  ],
  "Alfheim: Oweyn, the Dread Mountain (mini-boss)": [
    {
      "name": "Mountain Smash",
      "dice": "2d12",
      "range": 2,
      "target": "s",
      "text": "His heavy attack: the long-hafted spiked mace comes down on one hero up to 2 squares away. Attack roll. A parry still takes half (a beaten parry takes nothing and staggers him). +1d6 per Landslide. On a miss: nothing. AVALANCHE: the longer he isn't stopped, the harder he falls on you. Each time he hits a hero he gains 1 Landslide (max 3; mark it). Each Landslide gives +1d6 damage on all his attacks and +1 AC. At 3 Landslides he can't be frightened, restrained or slowed. STOP THE SLIDE: a beaten parry against him (any parry that takes no damage), or 100+ damage to him in one hit, staggers him: he loses all Landslides. At the end of a turn in which he hit no one, he loses 1. Parry him early and often, or he becomes the mountain."
    },
    {
      "name": "Haft Jab",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "His light attack: he rams the mace's iron-banded haft into one adjacent hero. Attack roll. Can be parried. On a hit: damage (+1d6 per Landslide) and pushed 1 square. On a miss: nothing."
    },
    {
      "name": "Avalanche Charge",
      "dice": "3d8",
      "range": 6,
      "target": "a",
      "text": "He charges up to 6 squares in a straight line, through heroes, like a landslide. Every hero in the path makes a DEX save against 10 + his attack bonus. Fail: full damage (+1d6 per Landslide) and knocked prone. Success: half damage. Can be parried by one hero standing in his path (a beaten parry stops the charge there and staggers him). Each hero hit counts for Avalanche. AVALANCHE: the longer he isn't stopped, the harder he falls on you. Each time he hits a hero he gains 1 Landslide (max 3; mark it). Each Landslide gives +1d6 damage on all his attacks and +1 AC. At 3 Landslides he can't be frightened, restrained or slowed. STOP THE SLIDE: a beaten parry against him (any parry that takes no damage), or 100+ damage to him in one hit, staggers him: he loses all Landslides. At the end of a turn in which he hit no one, he loses 1. Parry him early and often, or he becomes the mountain."
    },
    {
      "name": "Crushing Weight",
      "dice": "2d10",
      "range": 2,
      "target": "a",
      "text": "Echo of Ginnungagap: Xibalba gave him a stone from her void, set in his mace's head. He slams the mace into the marble: every hero within 2 squares makes a STR save against 10 + his attack bonus. Fail: full damage (+1d6 per Landslide), knocked prone and 1 Drag. Success: half damage. Dodge only, can't be parried. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    },
    {
      "name": "Dread Bellow",
      "dice": "2d8",
      "range": 6,
      "target": "a",
      "text": "Golden move. He bellows his queen's name and the Golden Wave rolls out with it: every hero within 6 squares makes a WIS save against 10 + his attack bonus. Fail: full damage and 1 Fade. Success: half damage. Dodge only, can't be parried. Gives him no Landslide. The Hexblade takes the damage but never gains Fade. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember."
    },
    {
      "name": "Avalanche",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Mini-boss of Alfheim, champion of the golden city's arena, for a level 9-10 party of 4: HP 2,150, AC 17 (+1 per Landslide), size 1 (a giant of a man, but a man), speed 7, attack +10, can't be pushed or pulled. Oweyn, the Dread Mountain: a mortal warlord from the northern mountains who knelt to Izat'al of his own will. She let him keep his memories as a reward, so he remembers every one of his victories, and he has never lost in her arena. Fighting him is the city's favourite show: the hollow citizens cheer without knowing why. Roll a d6: 1 Mountain Smash, 2 Haft Jab, 3 Avalanche Charge, 4 Crushing Weight, 5 Dread Bellow, 6 Mountain Smash. AVALANCHE: the longer he isn't stopped, the harder he falls on you. Each time he hits a hero he gains 1 Landslide (max 3; mark it). Each Landslide gives +1d6 damage on all his attacks and +1 AC. At 3 Landslides he can't be frightened, restrained or slowed. STOP THE SLIDE: a beaten parry against him (any parry that takes no damage), or 100+ damage to him in one hit, staggers him: he loses all Landslides. At the end of a turn in which he hit no one, he loses 1. Parry him early and often, or he becomes the mountain. Stays dead. FADING (Izat'al's Golden Wave, the rule of Alfheim): every golden move that hits a hero, or that they fail a WIS save against, gives them 1 Fade (max 3), and the enemy that did it heals 50 HP. Each Fade gives -1 on WIS saves. At 3 Fade they are Hollowed: until the end of their next turn they have no reaction (no Dodge or Parry) and forget one equipped ability of their choice; then their Fade drops to 0. Remember to wake: a hero who spends half their movement and says aloud one thing their hero remembers since the capture (a death, a place, a name; never the same one twice in a fight) loses all Fade, and golden moves can't give them Fade until their next turn. An ally can call their name (an action: -1 Fade). The Hexblade never gains Fade. Hold on to what you remember. VOID DRAG (Xibalba's gravity, the rule of Ginnungagap): every void move that hits a hero, or that they fail a save against, gives them 1 Drag (max 3). Each Drag gives -1 square of speed, and every pull moves them 1 square further. At 3 Drag they are Held Down: prone, speed 0, and attacks against them have advantage until the end of their next turn; then their Drag drops to 0. Anchor to shed it: a hero who spends half their movement holding a pillar, a chain or an anchor stone loses all Drag, and pulls can't move them until their next turn. An ally can pull them free (an action: -1 Drag). Stay near the anchors."
    }
  ],
  "Jotunheim: Azuri, the Wingless (sparring test)": [
    {
      "name": "Sparring Rules",
      "dice": "0",
      "range": 20,
      "target": "a",
      "text": "GM rules. Azuri's test (Jotunheim beat 10), for a level 7 party: HP 1,400, AC 17, size 2x2, speed 8; the youngest Noctis sister, wingless (Taranis tore her wings off), a duelist with a curved blade. SPARRING: nobody dies. A hero who would drop to 0 HP stays at 1 and is out of the match. She yields when she reaches 700 HP or after 4 rounds; whoever is still standing then wins it. FURY-FIRE: her hair burns cold blue-white (her rage, not rot and not gold). Every time a hero hits her, she gains 1 Fury (max 3); each Fury adds +1d6 to her next hit, then Fury drops to 0. She goes for the hero with the biggest weapon first. Roll a d6 (1-6 in this order). As an ally (Side: ally on her sheet), she uses the same moves on the heroes' enemies, moved by hand; heroes can't target her."
    },
    {
      "name": "Grounded Lunge",
      "dice": "2d8",
      "range": 3,
      "target": "s",
      "text": "She dashes up to 3 squares in a straight line and cuts. Attack roll against the target's AC. Can be parried or dodged. On a miss she still ends next to the target, off balance: the next attack against her has advantage. FURY-FIRE: her hair burns cold blue-white (her rage, not rot and not gold). Every time a hero hits her, she gains 1 Fury (max 3); each Fury adds +1d6 to her next hit, then Fury drops to 0."
    },
    {
      "name": "Crescent Arc",
      "dice": "2d6",
      "range": 1,
      "target": "a",
      "text": "A full spin of the curved blade, trailing blue fire: every hero next to her makes a DEX save against 10 + her attack bonus, half damage on a success. Dodge only, can't be parried. FURY-FIRE: her hair burns cold blue-white (her rage, not rot and not gold). Every time a hero hits her, she gains 1 Fury (max 3); each Fury adds +1d6 to her next hit, then Fury drops to 0."
    },
    {
      "name": "Where Wings Were",
      "dice": "0",
      "range": 1,
      "target": "s",
      "text": "No damage now. She drops into a low guard, scars to the wall. Until her next turn, the first melee attack against her is turned aside unless its roll beats her AC by 5 or more, and she answers with a 2d8 counter-cut (attack roll; dodge only). Ranged attacks and spells ignore the guard."
    },
    {
      "name": "Blue Fury",
      "dice": "2d8",
      "range": 1,
      "target": "s",
      "text": "She spends all her Fury in one cut, her hair flaring white. Attack roll against the target's AC, +1d6 per Fury spent. Can be parried: a hero who parries it knocks her prone instead of taking a counter. FURY-FIRE: her hair burns cold blue-white (her rage, not rot and not gold). Every time a hero hits her, she gains 1 Fury (max 3); each Fury adds +1d6 to her next hit, then Fury drops to 0."
    },
    {
      "name": "Is That All?",
      "dice": "0",
      "range": 6,
      "target": "s",
      "text": "No damage. She points her blade at one hero and laughs. That hero makes a WIS save against 10 + her attack bonus or, until the end of their next turn, has disadvantage on attacks against anyone but her. Can't be dodged or parried."
    },
    {
      "name": "Ground Dancer",
      "dice": "1d8",
      "range": 1,
      "target": "s",
      "text": "A quick cut, then she slips away: attack roll against the target's AC, then she moves up to 3 squares without provoking. Can be parried or dodged. On a miss she still moves. FURY-FIRE: her hair burns cold blue-white (her rage, not rot and not gold). Every time a hero hits her, she gains 1 Fury (max 3); each Fury adds +1d6 to her next hit, then Fury drops to 0."
    }
  ]
}
