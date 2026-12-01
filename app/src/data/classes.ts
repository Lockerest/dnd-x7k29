// Copied from the live page (index.html). The parity tests in e2e/parity check
// the classes the page has stay identical; the Hexblade and Duelist are new.
import type { ClassId } from '../logic/types'

export type ClassAbility = { name: string; cost: number; text: string }
export type ClassInfo = { name: string; description: string; hp: number; stamina: number; regen: number; abilities: ClassAbility[] }

/** Classes added after the backup page: not on the old default board. */
export const NEW_CLASSES: string[] = ['hexblade', 'duelist']

/** Playable classes. hp, stamina and regen are table values (before x SC). */
export const CLASSES: Record<ClassId, ClassInfo> = {
  "fighter": {
    "name": "Fighter",
    "description": "Tough, 20 stamina back per turn",
    "hp": 210,
    "stamina": 100,
    "regen": 20,
    "abilities": [
      {
        "name": "Power Strike",
        "cost": 2,
        "text": "+1d8 damage on a hit"
      },
      {
        "name": "Multi-Slash",
        "cost": 3,
        "text": "One extra attack this turn"
      },
      {
        "name": "Shield Bash",
        "cost": 2,
        "text": "STR save or target is knocked prone"
      },
      {
        "name": "Second Wind",
        "cost": 3,
        "text": "Heal 1d10 + level"
      }
    ]
  },
  "archer": {
    "name": "Archer",
    "description": "Ranged, steady stamina",
    "hp": 165,
    "stamina": 100,
    "regen": 20,
    "abilities": [
      {
        "name": "Piercing Shot",
        "cost": 1,
        "text": "+1d6, ignores half cover"
      },
      {
        "name": "Triple Volley",
        "cost": 3,
        "text": "Three arrows, each at -2 to hit"
      },
      {
        "name": "Pinning Shot",
        "cost": 2,
        "text": "DEX save or speed 0 until your next turn"
      },
      {
        "name": "Hunter's Eye",
        "cost": 1,
        "text": "Mark a weak point: next hit crits on 19-20"
      }
    ]
  },
  "mage": {
    "name": "Mage",
    "description": "Big pool, slow regen",
    "hp": 135,
    "stamina": 140,
    "regen": 10,
    "abilities": [
      {
        "name": "Firebolt",
        "cost": 1,
        "text": "2d8 fire, ranged"
      },
      {
        "name": "Ember Burst",
        "cost": 4,
        "text": "15 ft radius, 4d6 fire, DEX half"
      },
      {
        "name": "Arcane Ward",
        "cost": 3,
        "text": "Absorb 50 + 10 per level damage"
      },
      {
        "name": "Mending Light",
        "cost": 3,
        "text": "Heal 2d8 + INT, once per turn"
      }
    ]
  },
  "thief": {
    "name": "Assassin",
    "description": "Silent, strikes from behind",
    "hp": 150,
    "stamina": 100,
    "regen": 20,
    "abilities": [
      {
        "name": "Backstab",
        "cost": 2,
        "text": "3d6; Sneak Attack adds its dice with advantage or an ally adjacent"
      },
      {
        "name": "Cutting Flurry",
        "cost": 2,
        "text": "Two quick light-weapon attacks"
      },
      {
        "name": "Smoke Bomb",
        "cost": 3,
        "text": "5 ft cloud, heavily obscured, free Disengage"
      },
      {
        "name": "Garrote",
        "cost": 2,
        "text": "Wire grab from behind: restrained, silenced, bleeds each turn"
      }
    ]
  },
  "warrior": {
    "name": "Warrior",
    "description": "Heavy weapons, hits hard",
    "hp": 225,
    "stamina": 100,
    "regen": 20,
    "abilities": [
      {
        "name": "Heavy Swing",
        "cost": 2,
        "text": "A big two-handed swing"
      },
      {
        "name": "Guard Break",
        "cost": 3,
        "text": "Smash through a shield"
      },
      {
        "name": "Brace",
        "cost": 1,
        "text": "Plant your feet: harder to stagger"
      }
    ]
  },
  "sorcerer": {
    "name": "Sorcerer",
    "description": "Elemental caster, wide area",
    "hp": 135,
    "stamina": 140,
    "regen": 10,
    "abilities": [
      {
        "name": "Elemental Bolt",
        "cost": 1,
        "text": "A bolt of fire, ice or lightning"
      },
      {
        "name": "Burning Ground",
        "cost": 3,
        "text": "Scorch an area"
      },
      {
        "name": "Frost Veil",
        "cost": 3,
        "text": "Resist cold and fire for the fight"
      }
    ]
  },
  "spearhand": {
    "name": "Mystic Spearhand",
    "description": "Spear and magick, pulls enemies in",
    "hp": 180,
    "stamina": 110,
    "regen": 20,
    "abilities": [
      {
        "name": "Spear Thrust",
        "cost": 1,
        "text": "A reaching thrust"
      },
      {
        "name": "Sweeping Lance",
        "cost": 2,
        "text": "A wide spear sweep"
      },
      {
        "name": "Pull Stance",
        "cost": 2,
        "text": "Ready to pull an enemy in"
      }
    ]
  },
  "magickarcher": {
    "name": "Magick Archer",
    "description": "Enchanted arrows and sigils",
    "hp": 150,
    "stamina": 120,
    "regen": 15,
    "abilities": [
      {
        "name": "Enchanted Arrow",
        "cost": 1,
        "text": "An arrow charged with magick"
      },
      {
        "name": "Sigil Shot",
        "cost": 2,
        "text": "An arrow that leaves a sigil"
      },
      {
        "name": "Healing Sigil",
        "cost": 3,
        "text": "Heal 2d6 + INT"
      }
    ]
  },
  "trickster": {
    "name": "Trickster",
    "description": "Illusions and decoys",
    "hp": 150,
    "stamina": 110,
    "regen": 20,
    "abilities": [
      {
        "name": "Quick Jab",
        "cost": 1,
        "text": "A fast jab"
      },
      {
        "name": "Mirror Step",
        "cost": 2,
        "text": "Step aside and leave an image"
      },
      {
        "name": "Distract",
        "cost": 1,
        "text": "Dex check to pull attention"
      }
    ]
  },
  "hexblade": {
    "name": "Hexblade",
    "description": "A living bone blade that feeds on blood",
    "hp": 180,
    "stamina": 100,
    "regen": 20,
    "abilities": [
      {
        "name": "Hooked Slash",
        "cost": 1,
        "text": "A hooking cut"
      },
      {
        "name": "Bloodletting",
        "cost": 2,
        "text": "The target bleeds for 2 rounds"
      },
      {
        "name": "Blood Mark",
        "cost": 1,
        "text": "Mark an enemy: +1d4 damage, heal 2 per hit"
      }
    ]
  },
  "duelist": {
    "name": "Duelist",
    "description": "Parries and counters, punished for mistakes",
    "hp": 165,
    "stamina": 110,
    "regen": 20,
    "abilities": [
      {
        "name": "Riposte",
        "cost": 1,
        "text": "Strike back after a clean parry"
      },
      {
        "name": "Lunge",
        "cost": 2,
        "text": "Close 2 squares and thrust"
      },
      {
        "name": "Challenge",
        "cost": 1,
        "text": "Mark an enemy that must face you"
      }
    ]
  }
}
