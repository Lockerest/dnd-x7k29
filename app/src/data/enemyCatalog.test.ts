import { describe, expect, it } from 'vitest'
import { THEMES } from './audio'
import { CATALOG, catalogSheets, regionSetKey, type CatalogEntry } from './enemyCatalog'
import { SKILL_SETS } from './skillSets'
import type { Enemy } from '../logic/types'

const find = (region: string, list: 'commons' | 'bosses' | 'end', label: string) => CATALOG.find((r) => r.region.startsWith(region))![list].find((e) => e.label === label)!
let n = 0
const ids = () => `e${++n}`
const all = () => true

describe('the bestiary picker', () => {
  it('has the seven regions in story order, each with commons, bosses and an end boss', () => {
    expect(CATALOG.map((r) => r.region.split(' (')[0])).toEqual(['Niflheim', 'Svartalfheim', 'Vanaheim', 'Jotunheim', 'Muspelheim', 'Ginnungagap', 'Alfheim'])
    for (const r of CATALOG) for (const list of [r.commons, r.bosses, r.end]) expect(list.length).toBeGreaterThan(0)
    expect(CATALOG[6]!.end.map((e) => e.label)).toEqual(["Izat'al (both spared)", "Izat'al (Arachne fell)", "Izat'al (Odi'ram fell)", "Izat'al (both fell)"])
  })

  it('every sheet has its move set and a real theme, except the Awakened Blood and the Gladehunter riders', () => {
    const themes = new Set(THEMES.map((t) => t.key))
    const missing: string[] = []
    for (const r of CATALOG)
      for (const e of [...r.commons, ...r.bosses, ...r.end])
        for (const chain of e.chains)
          for (const p of chain) {
            if (!p.set) missing.push(p.stats.name)
            else expect(SKILL_SETS[p.set], p.set).toBeDefined()
            if (p.theme) expect(themes.has(p.theme), p.theme).toBe(true)
          }
    expect(new Set(missing)).toEqual(new Set(['Awakened Blood', 'Gladehunter Rider']))
  })

  it('reads region sets under their own spelling', () => {
    expect(regionSetKey('Vanaheim', 'Miranil Gladehunter: lancer (elite)')).toBe('Vanaheim: Miranil Gladehunter (lancer, elite)')
    expect(regionSetKey('Niflheim', 'Bogeyman (horror, Desidia phase 2)')).toBe('Niflheim: Bogeyman (horror)')
    expect(regionSetKey('Niflheim', 'Nobody')).toBeUndefined()
  })

  it('a boss comes with every phase linked: fresh HP after 0, or the HP kept at a gate', () => {
    const k = catalogSheets(find('Vanaheim', 'end', 'Kernunos'), ids, (i) => `s${i}`, (key) => key !== 'rotarena')
    expect(k).toHaveLength(3)
    const [[a, p1], [b, p2], [c, p3]] = k as [string, Enemy][]
    expect(p1).toMatchObject({ name: 'Kernunos', hp: 2600, max: 2600, ac: 16, sz: 3, rk: 'u', th: 'kernunos', nx: b, sw: true })
    expect(p1.gvu).toContain('.mp4')
    expect(Object.keys(p1.sk!).length).toBe(SKILL_SETS['Kernunos: phase 1 (all)']!.length)
    expect(p2).toMatchObject({ th: 'rotforest', nx: c, pg: 10 })
    expect(p2.sw).toBeUndefined()
    expect(p3).toMatchObject({ name: 'Kernunos, Rooted', max: 2200 })
    expect(p3.th).toBeUndefined() // this table has no such theme
    expect(p3.nx).toBeUndefined()
    expect(a).not.toBe(b)
  })

  it('a one-sheet pick, two halves, and the first Aethelric scene', () => {
    const blood: CatalogEntry = find('Vanaheim', 'bosses', 'Awakened Blood (2 at the Idol’s half HP)')
    const [[, b]] = catalogSheets(blood, ids, (i) => `s${i}`, all) as [string, Enemy][]
    expect(b.sk).toBeUndefined()
    expect(b.nx).toBeUndefined()
    const t = catalogSheets(find('Ginnungagap', 'bosses', 'Tiferet, the Perfect Balance (void 2, both halves)'), ids, (i) => `s${i}`, all)
    expect(t.map(([, e]) => e.name)).toEqual(['Tiferet, left half', 'Tiferet, right half'])
    expect(t[0]![1].nx).toBeUndefined()
    const [[, ae]] = catalogSheets(find('Niflheim', 'end', 'Aethelric: first encounter (cave)'), ids, (i) => `s${i}`, all) as [string, Enemy][]
    expect(ae).toMatchObject({ pg: 75, pl: 'First encounter' })
    expect(ae.gt).toContain('ENOUGH GAMES')
    const g = catalogSheets(find('Vanaheim', 'commons', 'Miranil Gladehunter: archer (elite)'), ids, (i) => `s${i}`, all)
    expect(g.map(([, e]) => e.name)).toEqual([expect.stringContaining('Gladehunter'), 'Gladehunter Rider'])
  })
})
