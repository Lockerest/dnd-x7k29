// "Import pictures": the GM picks many pictures at once (his Gemini portraits) and
// each is saved to the table's picture library under its name (piclib/<slug>/<kind>,
// indexed in piclibx) and given to the enemies and heroes of that name: those on the
// table now, and any added later that have no picture of that kind yet.
//   "Morwen.png"                       -> every sheet named Morwen (Morwen 2, Morwen, the Shadow of Calden...)
//   "Aethelric, the First Defier.png"  -> only that sheet (a full name beats a short one)
//   "Assassin.png"                     -> every Assassin hero (a hero's own name beats the class)
// A last word sets what the picture is for: "portrait", "icon" (or "token"), "art"
// (boss art). Without one it becomes the portrait and the token icon both.
import { CLASSES } from '../data/classes'
import { abilitySlug } from './text'
import type { Character, Enemy } from './types'

export type PictureKind = 'portrait' | 'icon' | 'art'

/** A file name as a name slug and the pictures it sets. */
export function pictureFile(fileName: string): { slug: string; kinds: PictureKind[] } {
  const s = abilitySlug(fileName.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '))
  const tail: [RegExp, PictureKind[]][] = [
    [/_(boss_)?art$/, ['art']],
    [/_portrait$/, ['portrait']],
    [/_(icon|token)$/, ['icon']],
  ]
  for (const [re, kinds] of tail) if (re.test(s)) return { slug: s.replace(re, ''), kinds }
  return { slug: s, kinds: ['portrait', 'icon'] }
}

/** The names a sheet answers to, most exact first (rank 0 = its full name). */
export function sheetNames(name: unknown): string[] {
  const full = String(name || '').trim()
  const bare = full.replace(/\s+\d+$/, '')
  const short = bare.split(',')[0]!.trim()
  return [...new Set([full, bare, short].map(abilitySlug).filter(Boolean))]
}

/** What one picture goes to: "e:id" (enemy) or "c:id" (hero), and as what. */
export type PictureTarget = { key: string; file: string; kind: PictureKind }

/** Matches the files to the sheets: each sheet and kind gets the best-named file (its own name before its class or a shorter name). */
export function matchPictures(files: string[], enemies: Record<string, Enemy>, chars: Record<string, Character>): { targets: PictureTarget[]; unmatched: string[] } {
  const parsed = files.map((f) => ({ f, ...pictureFile(f) }))
  const sheets: [string, string[]][] = [
    ...Object.entries(enemies).flatMap(([id, e]) => (e ? [[`e:${id}`, sheetNames(e.name)] as [string, string[]]] : [])),
    ...Object.entries(chars).flatMap(([id, c]) => {
      if (!c) return []
      const cls = CLASSES[c.cls as keyof typeof CLASSES]?.name
      return [[`c:${id}`, [...sheetNames(c.name), ...(cls ? [abilitySlug(cls)] : [])]] as [string, string[]]]
    }),
  ]
  const targets: PictureTarget[] = []
  const used = new Set<string>()
  for (const [key, names] of sheets) {
    for (const kind of ['portrait', 'icon', 'art'] as PictureKind[]) {
      if (kind === 'art' && key[0] === 'c') continue
      let best: { f: string; rank: number } | null = null
      for (const p of parsed) {
        if (!p.kinds.includes(kind)) continue
        const rank = names.indexOf(p.slug)
        if (rank >= 0 && (!best || rank < best.rank)) best = { f: p.f, rank }
      }
      if (best) {
        targets.push({ key, file: best.f, kind })
        used.add(best.f)
      }
    }
  }
  return { targets, unmatched: files.filter((f) => !used.has(f)) }
}

/** The status line after an import: pictures saved to the library, sheets on the table updated now. */
export function pictureImportStatus(saved: number, sheets: number, failed: string[]): string {
  const parts = [`${saved} picture${saved === 1 ? '' : 's'} saved to the library`, `${sheets} sheet${sheets === 1 ? '' : 's'} on the table updated`]
  if (failed.length) parts.push(`couldn't read ${failed.join(', ')}`)
  return parts.join('; ')
}

/** The picture library index (piclibx): name slug -> the kinds saved for it. */
export type PicIndex = Record<string, Partial<Record<PictureKind, 1>>>

/** A library picture a sheet is still missing. */
export type LibraryFill = { key: string; slug: string; kind: PictureKind }

const STAMP: Record<PictureKind, string> = { portrait: 'pv', icon: 'iv', art: 'ba' }

/** For every enemy and hero, each picture it has none of yet that the library holds (best-named entry, same rules as an import). */
export function libraryFills(index: PicIndex | null, enemies: Record<string, Enemy>, chars: Record<string, Character>): LibraryFill[] {
  const names = Object.entries(index ?? {}).flatMap(([slug, kinds]) => Object.keys(kinds ?? {}).map((k) => `${slug} ${k}`))
  const { targets } = matchPictures(names, enemies, chars)
  return targets.flatMap((t) => {
    const sheet = (t.key[0] === 'e' ? enemies : chars)[t.key.slice(2)] as Record<string, unknown>
    return sheet[STAMP[t.kind]] ? [] : [{ key: t.key, slug: pictureFile(t.file).slug, kind: t.kind }]
  })
}
