// Sanity checks on the game data, so a typo in a table fails the build.
import { TACTICS } from './tactics'
import { describe, expect, it } from 'vitest'
import { isUtilitySkill } from '../logic/skills'
import { abilitySlug, parseDice } from '../logic/text'
import { ABILITY_SOUNDS, AUDIO_BASE, REGION_TRACKS, THEME_GROUPS, THEMES, themeUrl } from './audio'
import { CLASSES } from './classes'
import { EFFECT_EMOJI, EFFECT_KEYWORDS } from './effects'
import { ABILITY_DAMAGE, ABILITY_HEAL, CLASS_STAT, SC, WEAPON_REACH } from './rules'
import { SKILL_ICONS } from './icons'
import { SKILL_SETS } from './skillSets'
import { CLASS_RULES } from './classRules'
import { PHASE_CLIPS } from './cutscenes'
import { videoUrl } from '../logic/cinematic'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/

describe('classes and rules', () => {
  const ids = Object.keys(CLASSES)
  it('has the eleven classes, each with a stat, a reach and its class rules', () => {
    expect(ids).toHaveLength(11)
    expect(Object.keys(CLASS_RULES).sort()).toEqual([...ids].sort())
    for (const r of Object.values(CLASS_RULES).flat()) expect(r.text.length, r.name).toBeGreaterThan(10)
    expect(Object.keys(CLASS_STAT).sort()).toEqual([...ids].sort())
    expect(Object.keys(WEAPON_REACH).sort()).toEqual([...ids].sort())
  })
  it('every class has positive stats and abilities with a cost and text', () => {
    for (const [id, c] of Object.entries(CLASSES)) {
      expect(c.hp * c.stamina * c.regen, id).toBeGreaterThan(0)
      expect(c.abilities.length, id).toBeGreaterThanOrEqual(3)
      for (const a of c.abilities) {
        expect(a.cost, a.name).toBeGreaterThanOrEqual(1)
        expect(a.text.length, a.name).toBeGreaterThan(5)
      }
    }
  })
  it('damage and healing tables use valid dice and real ability names', () => {
    const names = Object.values(CLASSES).flatMap((c) => c.abilities.map((a) => a.name))
    for (const [n, v] of Object.entries({ ...ABILITY_DAMAGE, ...ABILITY_HEAL })) {
      expect(parseDice(v.dice).length, n).toBeGreaterThan(0)
      expect(names, n).toContain(n)
    }
  })
  it('SC is 10', () => expect(SC).toBe(10))
})

describe('skill sets', () => {
  it('63 sets of valid skills with unique names', () => {
    expect(Object.keys(SKILL_SETS)).toHaveLength(172)
    // Every move set has a Tactics line, and every Tactics line belongs to a set.
    expect(Object.keys(TACTICS).sort()).toEqual(Object.keys(SKILL_SETS).sort())
    for (const t of Object.values(TACTICS)) expect(t.length).toBeGreaterThan(30)
    for (const [set, rows] of Object.entries(SKILL_SETS)) {
      expect(new Set(rows.map((r) => r.name)).size, set).toBe(rows.length)
      for (const r of rows) {
        expect(isUtilitySkill(r.dice) || parseDice(r.dice).length > 0, `${set}: ${r.name}`).toBe(true)
        expect(r.range, r.name).toBeGreaterThanOrEqual(1)
        expect(['s', 'a']).toContain(r.target)
      }
    }
  })
  it('every built-in boss icon is for a boss skill', () => {
    const slugs = new Set(
      Object.values(SKILL_SETS)
        .flat()
        .map((r) => abilitySlug(r.name)),
    )
    expect(Object.keys(SKILL_ICONS).filter((k) => !slugs.has(k))).toEqual([])
  })
  it('every boss skill has a sound', () => {
    const missing = Object.values(SKILL_SETS)
      .flat()
      .map((r) => abilitySlug(r.name))
      .filter((s) => !ABILITY_SOUNDS[s])
    expect(missing).toEqual([])
  })
})

describe('audio', () => {
  it('themes have unique keys and file ids', () => {
    expect(new Set(THEMES.map((t) => t.key)).size).toBe(THEMES.length)
    for (const t of THEMES) expect(t.id, t.key).toMatch(UUID)
  })
  it('four region tracks with their own keys and file ids', () => {
    expect(REGION_TRACKS.map((t) => t.key)).toEqual(['altar', 'frozennorth', 'caldenskeep', 'dreamwing', 'ifstrid', 'drowqueen', 'vanaheim', 'gravebound', 'jotunheim', 'aldrich', 'muspelheim', 'ginnungagap', 'alfheim', 'village', 'fateweaver', 'thubacane', 'sorana', 'briszt', 'seraphin', 'veserin', 'noctisduet', 'echo1void', 'echo2void', 'echo3void', 'echo4void', 'echo5void', 'echo1clear', 'echo2clear', 'echo3clear', 'echo4clear', 'echo5clear'])
    for (const t of REGION_TRACKS) if (!t.url) expect(t.id, t.key).toMatch(UUID)
    // Shipped files (the void echoes) live in public/ and play once.
    for (const t of REGION_TRACKS.filter((x) => x.url)) expect([t.url, t.once]).toEqual([`echoes/${t.id}.mp3`, true])
    expect(new Set([...THEMES, ...REGION_TRACKS].map((t) => t.id)).size).toBe(THEMES.length + REGION_TRACKS.length)
  })
  it('ability sound ids are file ids', () => {
    for (const [k, id] of Object.entries(ABILITY_SOUNDS)) {
      expect(id, k).toMatch(UUID)
      expect(k).toBe(abilitySlug(k))
    }
  })
  it('theme URLs', () => {
    expect(AUDIO_BASE).toMatch(/^https:\/\/.+\/$/)
    expect(themeUrl('abc')).toBe(`${AUDIO_BASE}abc.mp3`)
  })
  it('every phase-1 theme in the groups exists', () => {
    const keys = THEMES.map((t) => t.key)
    for (const [boss, g] of Object.entries(THEME_GROUPS)) expect(keys, boss).toContain(g[0])
  })
})

describe('effects', () => {
  it('six keyword groups, each case-insensitive, emoji only for elements', () => {
    expect(EFFECT_KEYWORDS).toHaveLength(6)
    for (const [re] of EFFECT_KEYWORDS) expect(re.flags).toContain('i')
    expect(Object.keys(EFFECT_EMOJI).sort()).toEqual(['bash', 'bolt', 'fire', 'ice', 'poison'])
  })
})

describe('phase-change clips', () => {
  it('has 19 distinct, playable video links with names', () => {
    expect(PHASE_CLIPS).toHaveLength(19)
    expect(new Set(PHASE_CLIPS.map((c) => c.v)).size).toBe(19)
    for (const c of PHASE_CLIPS) {
      expect(videoUrl(c.v)).toBe(c.v)
      expect(c.v).toMatch(/\/[0-9a-f-]{36}\.mp4$/)
      expect(c.n.length).toBeGreaterThan(3)
    }
  })
})

describe('weapon names', () => {
  it('plain at tier 1, the ancestor from tier 2, the GM’s own name above both; the Hexblade keeps her blade', async () => {
    const { weaponName, WEAPON_BASE, ANCESTORS, defaultName } = await import('./gear')
    const { CLASSES } = await import('./classes')
    for (const k of Object.keys(CLASSES)) expect(WEAPON_BASE[k], k).toBeTruthy()
    expect(Object.keys(ANCESTORS)).toHaveLength(Object.keys(CLASSES).length - 1)
    expect(weaponName({ cls: 'fighter' })).toEqual({ name: 'Sword and shield', base: 'Sword and shield' })
    expect(weaponName({ cls: 'fighter', wt: 2, name: 'Torvald' }).name).toBe('Ulfgar')
    expect(weaponName({ cls: 'fighter', wt: 3, name: ' valeria ' }).name).toBe('Astrid')
    expect(weaponName({ cls: 'fighter', wt: 2, name: 'Freydis', fem: true }).name).toBe('Astrid')
    expect(defaultName('archer')).toBe('Hadrian')
    expect(defaultName('fighter', true)).toBe('Valeria')
    expect(defaultName('nobody')).toBe('Nameless')
    expect(weaponName({ cls: 'hexblade', wt: 4 }).name).toBe('Bone whip-sword')
    expect(weaponName({ cls: 'mage', wt: 2, wn: ' Ash ' }).name).toBe('Ash')
    expect(weaponName({ cls: 'mage', wt: 2, wn: '  ' }).name).toBe('Oswin')
    expect(weaponName({})).toEqual({ name: 'Weapon', base: 'Weapon' })
  })
})
