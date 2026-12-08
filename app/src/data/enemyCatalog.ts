// The GM's "Add from the bestiary" picker: every enemy by region, in three lists
// (commons, bosses, end boss). An entry adds ready sheets: preset stats, its move set,
// its theme and phase-change clip, and every later phase linked behind the first.
import { BOSS_STATS, REGION_STATS, type BossStats } from './bossStats'
import { AETHELRIC_75, AETHELRIC_SLAM_VIDEO } from './cinematics'
import { PHASE_CLIPS } from './cutscenes'
import { SKILL_SETS } from './skillSets'
import { addSkillSet } from '../logic/skills'
import type { Enemy } from '../logic/types'

/** One sheet of a boss: its stats, move set, theme and the clip played when it ends. */
export type CatalogPhase = {
  stats: BossStats
  set?: string
  theme?: string
  clip?: string
  /** Gate % on this sheet: the next phase takes over at this HP and keeps it. Without one, the next phase starts at full HP when this one hits 0. */
  gate?: number
  /** Anything else for the sheet (a scene script, a phase label). */
  extra?: Partial<Enemy>
}
/** A pick in the menu: one or more chains of phase sheets (Tiferet's two halves are two chains). */
export type CatalogEntry = { label: string; chains: CatalogPhase[][] }
export type CatalogRegion = { region: string; commons: CatalogEntry[]; bosses: CatalogEntry[]; end: CatalogEntry[] }

const clip = (start: string) => PHASE_CLIPS.find((c) => c.n.startsWith(start))!.v
const boss = (key: string) => BOSS_STATS[key]!
const one = (label: string, ...phases: CatalogPhase[]): CatalogEntry => ({ label, chains: [phases] })
const renamed = (s: BossStats, name: string): BossStats => ({ ...s, name })

/** A region preset's move set: the same key under the region, or the set's own spelling of it. */
export function regionSetKey(region: string, key: string): string | undefined {
  const fixed = key
    .replace(/, (Gravebound|Congregation) elite\)/, ', elite)')
    .replace(/ \(mini-boss\)$/, '')
    .replace(' (horror, Desidia phase 2)', ' (horror)')
    .replace(', groups of 2-3', '')
    .replace('Harpy Brood guardian', 'guardian')
    .replace(/^Miranil Gladehunter: (\w+) \(elite\)$/, 'Miranil Gladehunter ($1, elite)')
  return [`${region}: ${key}`, `${region}: ${fixed}`].find((k) => SKILL_SETS[k])
}

const RIDER = 'Miranil Gladehunter: rider'

// Each region's bosses that are not in its own preset list: halfway and secret bosses, then the end boss.
const BOSSES: Record<string, { bosses: CatalogEntry[]; end: CatalogEntry[] }> = {
  Niflheim: {
    bosses: [
      one('The Jailer (halfway)', { stats: boss('The Jailer (Calden, level 2)'), set: 'The Jailer (halfway)', theme: 'jailer' }),
      one(
        'Desidia (secret)',
        { stats: boss('Desidia: phase 1 (secret, level 3)'), set: 'Desidia: phase 1 (slumber, secret)', theme: 'desidia', clip: clip('Desidia') },
        { stats: boss('Desidia: phase 2 (nightmare)'), set: 'Desidia: phase 2 (nightmare)', theme: 'desidia' },
      ),
    ],
    end: [
      one('Aethelric: first encounter (cave)', {
        stats: boss('Aethelric: first encounter (cave, level 1)'),
        set: 'Aethelric: first encounter (3)',
        theme: 'aethelric',
        gate: 75,
        extra: { gt: AETHELRIC_75, gvu: AETHELRIC_SLAM_VIDEO, pl: 'First encounter' },
      }),
      one(
        'Aethelric (Calden)',
        { stats: boss('Aethelric: phase 1 (Calden, level 3)'), set: 'Aethelric: phase 1 (all)', theme: 'aethelric', clip: clip('Aethelric') },
        { stats: boss('Aethelric: phase 2 (golden)'), set: 'Aethelric: phase 2 (golden)', theme: 'firstdefier' },
      ),
    ],
  },
  Svartalfheim: {
    bosses: [
      one('Remade Triumvirate (halfway)', { stats: boss('Remade Triumvirate (Arachne, level 3-4)'), set: 'Remade Triumvirate (halfway)', theme: 'triumvirate' }),
      one('Dark Elf High Priestess (halfway)', { stats: boss('Dark Elf High Priestess (Arachne, level 3-4)'), set: 'Dark Elf High Priestess (halfway)' }),
      one(
        'Iniha Yunvra, the Drow Queen (secret)',
        { stats: boss('Iniha Yunvra: phase 1 (secret, Arachne, level 4)'), set: 'Iniha Yunvra: phase 1 (drow queen, secret)', theme: 'iniha', clip: clip('Iniha') },
        { stats: boss('Iniha Yunvra: phase 2 (brood mother)'), set: 'Iniha Yunvra: phase 2 (brood mother)', theme: 'iniha' },
      ),
    ],
    end: [
      one(
        'Arachne',
        { stats: boss('Arachne: phase 1 (human, level 4)'), set: 'Arachne: phase 1 (all)', theme: 'arachne', clip: clip('Arachne') },
        { stats: boss('Arachne: phase 2 (spider)'), set: 'Arachne: phase 2 (all)', theme: 'thecollector' },
      ),
    ],
  },
  Vanaheim: {
    bosses: [
      one('The Corrupted Idol (halfway)', { stats: boss('The Corrupted Idol (Kernunos, level 5)'), set: 'The Corrupted Idol (halfway)', theme: 'corruptedidol' }),
      one('Awakened Blood (2 at the Idol’s half HP)', { stats: boss('Awakened Blood (Idol at half HP)') }),
      one(
        'Cadmus the Exhumed (secret)',
        { stats: boss('Cadmus the Exhumed: phase 1 (secret, Kernunos, level 5)'), set: 'Cadmus the Exhumed: phase 1 (secret)', theme: 'cadmus', clip: clip('Cadmus') },
        { stats: boss('Cadmus the Exhumed: phase 2 (the throne wakes)'), set: 'Cadmus the Exhumed: phase 2 (the throne wakes)', theme: 'cadmus' },
      ),
    ],
    end: [
      one(
        'Kernunos',
        { stats: boss('Kernunos: phase 1 (level 6)'), set: 'Kernunos: phase 1 (all)', theme: 'kernunos', clip: clip('Kernunos: phase 1') },
        { stats: boss('Kernunos: phase 2 (rotten, phase 3 continues it)'), set: 'Kernunos: phase 2 (all)', theme: 'rotforest', clip: clip('Kernunos: phase 2'), gate: 10 },
        { stats: renamed(boss('Kernunos: phase 2 (rotten, phase 3 continues it)'), 'Kernunos, Rooted'), set: 'Kernunos: phase 3 (rooted)', theme: 'rotarena' },
      ),
    ],
  },
  Jotunheim: {
    bosses: [
      one('Alithrax (halfway)', { stats: boss('Alithrax (Sky, level 6-7)'), set: 'Alithrax (halfway)', theme: 'alithrax' }),
      one(
        'Aldrich, Devourer of Gods (secret)',
        { stats: boss('Aldrich: phase 1 (secret, Sky, level 7)'), set: 'Aldrich: phase 1 (devourer, secret)', theme: 'aldrichboss', clip: clip('Aldrich') },
        { stats: boss('Aldrich: phase 2 (the gods break through)'), set: 'Aldrich: phase 2 (the gods break through)', theme: 'aldrichboss' },
      ),
    ],
    end: [
      one(
        'The Nameless King',
        { stats: boss('Nameless King: phase 1 (storm rider, level 7)'), set: 'Nameless King: phase 1 (storm rider)', theme: 'namelessking', clip: clip('Nameless King: phase 1') },
        { stats: boss('Nameless King: phase 2 (on foot)'), set: 'Nameless King: phase 2 (on foot)', theme: 'kingonfoot', clip: clip('Nameless King: phase 2') },
        { stats: boss('Nameless King: phase 3 (cloud dragon)'), set: 'Nameless King: phase 3 (cloud dragon)', theme: 'kingonfoot' },
      ),
    ],
  },
  Muspelheim: {
    bosses: [
      one(
        'Azael (halfway)',
        { stats: boss('Azael phase 1 (Odi’ram, level 8)'), set: 'Azael: phase 1 (halfway)', theme: 'azael', clip: clip('Azael') },
        { stats: boss('Azael phase 2 (unchained)'), set: 'Azael: phase 2 (unchained)', theme: 'azael' },
      ),
      one(
        'Tenjin, Warden of the Shard (secret)',
        { stats: boss('Tenjin: phase 1 (secret, Odi’ram, level 8)'), set: 'Tenjin: phase 1 (shard warden, secret)', theme: 'tenjin', clip: clip('Tenjin') },
        { stats: boss('Tenjin: phase 2 (red thunder)'), set: 'Tenjin: phase 2 (red thunder)', theme: 'tenjin' },
      ),
    ],
    end: [
      one(
        "Odi'ram",
        { stats: boss("Odi'ram: phase 1 (titan, level 8)"), set: "Odi'ram: phase 1 (titan)", theme: 'odiram', clip: clip("Odi'ram: phase 1") },
        { stats: boss("Odi'ram: phase 2 (unbound)"), set: "Odi'ram: phase 2 (unbound)", theme: 'emberrage', clip: clip("Odi'ram: phase 2") },
        { stats: boss("Odi'ram: phase 3 (blue fire)"), set: "Odi'ram: phase 3 (blue fire)", theme: 'emberrage' },
      ),
    ],
  },
  Ginnungagap: {
    bosses: [
      one('Yesod, the Infinite Witness (void 1)', { stats: boss('Yesod (void 1, level 9)'), set: 'Yesod, the Infinite Witness (void 1)', theme: 'yesod' }),
      {
        label: 'Tiferet, the Perfect Balance (void 2, both halves)',
        chains: [
          [{ stats: boss('Tiferet, left half (void 2, level 9)'), set: 'Tiferet, the Perfect Balance (void 2)', theme: 'tiferet' }],
          [{ stats: boss('Tiferet, right half (void 2, level 9)'), set: 'Tiferet, the Perfect Balance (void 2)', theme: 'tiferet' }],
        ],
      },
      one(
        'Zarael (void 3)',
        { stats: boss('Zarael phase 1 (void 3, level 9)'), set: 'Zarael: phase 1 (masked, void 3)', theme: 'zarael', clip: clip('Zarael') },
        { stats: boss('Zarael phase 2 (faceless)'), set: 'Zarael: phase 2 (faceless)', theme: 'zarael' },
      ),
    ],
    end: [
      one(
        'Xibalba',
        { stats: boss('Xibalba: phase 1 (rift, level 9)'), set: 'Xibalba: phase 1 (rift)', theme: 'xibalba', clip: clip('Xibalba: phase 1') },
        { stats: boss('Xibalba: phase 2 (brood)'), set: 'Xibalba: phase 2 (brood)', theme: 'collapsingvoid', clip: clip('Xibalba: phase 2') },
        { stats: boss('Xibalba: phase 3 (singularity)'), set: 'Xibalba: phase 3 (singularity)', theme: 'collapsingvoid' },
      ),
    ],
  },
  Alfheim: {
    bosses: [one('The Great Yokai (halfway)', { stats: boss('The Great Yokai (Izat’al, level 9-10)'), set: 'The Great Yokai (halfway)', theme: 'greatyokai' })],
    // Her phase 2 depends on who the party spared: one pick per outcome. Phase 3 takes over at the dragon's half HP.
    end: ['both spared', 'Arachne fell', "Odi'ram fell", 'both fell'].map((v) =>
      one(
        `Izat'al (${v})`,
        { stats: boss("Izat'al: phase 1 (sorceress, level 10)"), set: "Izat'al: phase 1 (sorceress)", theme: 'izatal', clip: clip("Izat'al: human") },
        { stats: boss("Izat'al: phase 2 (dragon, phase 3 continues it)"), set: `Izat'al: phase 2 (${v})`, theme: 'dragonqueen', clip: clip("Izat'al: dragon"), gate: 50 },
        { stats: renamed(boss("Izat'al: phase 2 (dragon, phase 3 continues it)"), "Izat'al, the Monster"), set: "Izat'al: phase 3 (the monster)", theme: 'dragonqueen' },
      ),
    ),
  },
}

/** The picker's regions, in story order. */
export const CATALOG: CatalogRegion[] = Object.entries(REGION_STATS).map(([label, items]) => {
  const region = label.split(' (')[0]!
  const commons: CatalogEntry[] = []
  const bosses: CatalogEntry[] = []
  const rider = items[RIDER]
  for (const [key, stats] of Object.entries(items)) {
    if (key === RIDER) continue
    const chains = [[{ stats, set: regionSetKey(region, key) }]]
    // A Gladehunter is a centaur and its rider: two sheets, two HP pools.
    if (rider && key.startsWith('Miranil Gladehunter')) chains.push([{ stats: rider, set: undefined }])
    ;(stats.rk === 'u' ? bosses : commons).push({ label: key, chains })
  }
  const extra = BOSSES[region]!
  return { region: label, commons, bosses: [...bosses, ...extra.bosses], end: extra.end }
})

/**
 * The sheets an entry makes, as [id, sheet] pairs in chain order: preset stats at full HP,
 * the move set, the theme when this table has it, and each phase linked to the next
 * (a gate keeps the HP; otherwise the next one starts fresh when this one hits 0).
 */
export function catalogSheets(entry: CatalogEntry, newId: () => string, skillKey: (index: number) => string, themeAvailable: (key: string) => boolean): [string, Enemy][] {
  return entry.chains.flatMap((chain) => {
    const ids = chain.map(() => newId())
    return chain.map((p, i): [string, Enemy] => {
      const s = p.stats
      const sheet: Enemy = { name: s.name, type: 'Monster', x10: true, hp: s.max, max: s.max, sz: s.sz, spd: s.spd, bon: 0, pm: 0, po: 0, ac: s.ac, ab: s.ab, dm: '1d8', er: 1, ib: 0, rk: s.rk, ...p.extra }
      if (p.set) sheet.sk = addSkillSet(undefined, SKILL_SETS[p.set]!, skillKey)
      if (p.theme && themeAvailable(p.theme)) sheet.th = p.theme
      if (p.clip) sheet.gvu = p.clip
      if (p.gate) sheet.pg = p.gate
      const next = ids[i + 1]
      if (next) {
        sheet.nx = next
        if (!p.gate) sheet.sw = true
      }
      return [ids[i]!, sheet]
    })
  })
}
