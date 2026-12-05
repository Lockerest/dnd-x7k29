// "Import pictures": the GM picks many pictures at once (his Gemini portraits) and
// each is matched by its file name to the enemies and heroes on the table.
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

/** The status line after an import. */
export function pictureImportStatus(sheets: number, unmatched: string[], failed: string[]): string {
  const parts = [`${sheets} sheet${sheets === 1 ? '' : 's'} updated`]
  if (unmatched.length) parts.push(`no enemy or hero named ${unmatched.join(', ')}`)
  if (failed.length) parts.push(`couldn't read ${failed.join(', ')}`)
  return parts.join('; ')
}
