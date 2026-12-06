// "Import pictures": the GM picks many portraits at once. Each is resized the way a
// single upload is, saved to the table's picture library under its name, and given
// right away to the enemies and heroes of that name on the table (logic/pictureImport.ts).
// Sheets added later get theirs from the library (useAutoPictures).
import { useContext, useRef, useState } from 'react'
import { matchPictures, pictureFile, pictureImportStatus, type PictureKind } from '../logic/pictureImport'
import type { Character, Enemy } from '../logic/types'
import { bossArtImage, portraitImage, readFile, tokenIcon, type ImageKit } from './images'
import { ImagesContext, kitOr } from './imageKit'

export type PictureImportProps = {
  enemies: Record<string, Enemy>
  chars: Record<string, Character>
  setIcon: (key: string, data: string) => Promise<void>
  setPortrait: (id: string, data: string) => Promise<void>
  setBossArt: (id: string, data: string) => Promise<void>
  /** Saves a picture to the library under a name slug. */
  savePicture: (slug: string, kind: PictureKind, data: string) => Promise<void>
  /** Called after an import, so the library is read again. */
  onSaved?: () => void
}

const PROCESS: Record<PictureKind, (kit: ImageKit, src: string) => Promise<string>> = { portrait: portraitImage, icon: tokenIcon, art: bossArtImage }

export function PictureImport({ enemies, chars, setIcon, setPortrait, setBossArt, savePicture, onSaved = () => {} }: PictureImportProps) {
  const kit = kitOr(useContext(ImagesContext))
  const input = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState('')
  const run = async (files: File[]) => {
    const made = new Map<string, string>()
    const failed: string[] = []
    let saved = 0
    for (const f of files) {
      const { slug, kinds } = pictureFile(f.name)
      if (!slug) continue
      try {
        const src = await readFile(f, 'dataUrl')
        for (const k of kinds) {
          const data = await PROCESS[k](kit, src)
          made.set(`${k}|${f.name}`, data)
          await savePicture(slug, k, data)
        }
        saved++
      } catch {
        failed.push(f.name)
      }
      setStatus(`${saved} of ${files.length} saved...`)
    }
    const { targets } = matchPictures(
      files.map((f) => f.name),
      enemies,
      chars,
    )
    const sheets = new Set<string>()
    for (const t of targets) {
      const data = made.get(`${t.kind}|${t.file}`)
      if (!data) continue
      const id = t.key.slice(2)
      if (t.kind === 'icon') await setIcon(t.key, data)
      else if (t.kind === 'portrait') await setPortrait(id, data)
      else await setBossArt(id, data)
      sheets.add(t.key)
    }
    setStatus(pictureImportStatus(saved, sheets.size, failed))
    onSaved()
  }
  return (
    <div className="row mini">
      <button onClick={() => input.current!.click()}>Import pictures</button>
      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple
        hidden
        aria-label="Picture files"
        onChange={(e) => {
          const fs = [...(e.target.files ?? [])]
          e.target.value = ''
          if (fs.length) void run(fs)
        }}
      />
      <span className="sub">{status || 'Name each file after an enemy or hero (or a class). Saved for later too.'}</span>
    </div>
  )
}
