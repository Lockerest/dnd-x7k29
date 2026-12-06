import { describe, expect, it } from 'vitest'
import { libraryFills, matchPictures, pictureFile, pictureImportStatus, sheetNames } from './pictureImport'

describe('pictureFile', () => {
  it('reads the name and what the picture is for', () => {
    expect(pictureFile("Odi'ram.png")).toEqual({ slug: 'odi_ram', kinds: ['portrait', 'icon'] })
    expect(pictureFile('Morwen - portrait.jpg')).toEqual({ slug: 'morwen', kinds: ['portrait'] })
    expect(pictureFile('morwen_token.webp')).toEqual({ slug: 'morwen', kinds: ['icon'] })
    expect(pictureFile('Morwen icon.png')).toEqual({ slug: 'morwen', kinds: ['icon'] })
    expect(pictureFile('Aethelric boss art.png')).toEqual({ slug: 'aethelric', kinds: ['art'] })
    expect(pictureFile('Aethelric art.png')).toEqual({ slug: 'aethelric', kinds: ['art'] })
  })
})

describe('sheetNames', () => {
  it('full name, then without its copy number, then before the comma', () => {
    expect(sheetNames('Morwen, the Shadow of Calden 2')).toEqual(['morwen_the_shadow_of_calden_2', 'morwen_the_shadow_of_calden', 'morwen'])
    expect(sheetNames('Servant')).toEqual(['servant'])
    expect(sheetNames(undefined)).toEqual([])
  })
})

describe('matchPictures', () => {
  const enemies = {
    a: { name: 'Aethelric' },
    b: { name: 'Aethelric, the First Defier' },
    s: { name: 'Servant 2' },
    x: null,
  } as never
  const chars = { h: { name: 'Aurelia', cls: 'thief' }, k: { name: 'Kai', cls: 'mage' }, z: null, q: { name: 'Q', cls: 'nope' } } as never

  it('gives each sheet the best-named file, per kind', () => {
    const r = matchPictures(['Aethelric.png', 'Aethelric, the First Defier.png', 'Servant icon.png', 'Assassin.png', 'Aurelia portrait.png', 'Aethelric art.png', 'Nobody.png'], enemies, chars)
    const at = (key: string, kind: string) => r.targets.find((t) => t.key === key && t.kind === kind)?.file
    expect(at('e:a', 'portrait')).toBe('Aethelric.png')
    expect(at('e:b', 'portrait')).toBe('Aethelric, the First Defier.png')
    expect(at('e:b', 'art')).toBe('Aethelric art.png')
    expect(at('e:s', 'icon')).toBe('Servant icon.png')
    expect(at('e:s', 'portrait')).toBeUndefined()
    expect(at('c:h', 'portrait')).toBe('Aurelia portrait.png')
    expect(at('c:h', 'icon')).toBe('Assassin.png')
    expect(at('c:k', 'icon')).toBeUndefined()
    expect(r.unmatched).toEqual(['Nobody.png'])
  })
})

describe('pictureImportStatus', () => {
  it('says what happened', () => {
    expect(pictureImportStatus(1, 1, [])).toBe('1 picture saved to the library; 1 sheet on the table updated')
    expect(pictureImportStatus(3, 0, ['b.png'])).toBe("3 pictures saved to the library; 0 sheets on the table updated; couldn't read b.png")
  })
})

describe('libraryFills', () => {
  it('gives each sheet the library pictures it has none of yet', () => {
    const enemies = { a: { name: 'Morwen, the Shadow of Calden' }, b: { name: 'Morwen 2', pv: 5, iv: 5 }, c: { name: 'Nobody' } } as never
    const chars = { h: { name: 'Aurelia', cls: 'thief', iv: 3 } } as never
    const index = { morwen: { portrait: 1, icon: 1 }, assassin: { portrait: 1, icon: 1 }, morwen_the_shadow_of_calden: { art: 1 } } as never
    expect(libraryFills(index, enemies, chars)).toEqual([
      { key: 'e:a', slug: 'morwen', kind: 'portrait' },
      { key: 'e:a', slug: 'morwen', kind: 'icon' },
      { key: 'e:a', slug: 'morwen_the_shadow_of_calden', kind: 'art' },
      { key: 'c:h', slug: 'assassin', kind: 'portrait' },
    ])
    expect(libraryFills(null, enemies, chars)).toEqual([])
    expect(libraryFills({ x: null } as never, enemies, chars)).toEqual([])
  })
})
