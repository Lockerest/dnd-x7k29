// "Import pictures": the GM picks many portraits at once; each is matched by its
// file name to the enemies and heroes on the table (logic/pictureImport.ts) and
// saved as their portrait and token icon (or only one, or boss art), resized the
// same way as a single upload.
import { useContext, useRef, useState } from 'react'
import { matchPictures, pictureImportStatus, type PictureKind } from '../logic/pictureImport'
import type { Character, Enemy } from '../logic/types'
import { bossArtImage, portraitImage, readFile, tokenIcon, type ImageKit } from './images'
import { ImagesContext, kitOr } from './imageKit'

export type PictureImportProps = {
  enemies: Record<string, Enemy>
  chars: Record<string, Character>
  setIcon: (key: string, data: string) => Promise<void>
  setPortrait: (id: string, data: string) => Promise<void>
  setBossArt: (id: string, data: string) => Promise<void>
}

const PROCESS: Record<PictureKind, (kit: ImageKit, src: string) => Promise<string>> = { portrait: portraitImage, icon: tokenIcon, art: bossArtImage }

export function PictureImport({ enemies, chars, setIcon, setPortrait, setBossArt }: PictureImportProps) {
  const kit = kitOr(useContext(ImagesContext))
  const input = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState('')
  const run = async (files: File[]) => {
    const byName = new Map(files.map((f) => [f.name, f]))
    const { targets, unmatched } = matchPictures([...byName.keys()], enemies, chars)
    const made = new Map<string, Promise<string>>()
    const failed = new Set<string>()
    const sheets = new Set<string>()
    let n = 0
    for (const t of targets) {
      const k = `${t.kind}|${t.file}`
      if (!made.has(k)) made.set(k, readFile(byName.get(t.file)!, 'dataUrl').then((src) => PROCESS[t.kind](kit, src)))
      let data: string
      try {
        data = await made.get(k)!
      } catch {
        failed.add(t.file)
        continue
      }
      const id = t.key.slice(2)
      if (t.kind === 'icon') await setIcon(t.key, data)
      else if (t.kind === 'portrait') await setPortrait(id, data)
      else await setBossArt(id, data)
      sheets.add(t.key)
      setStatus(`${++n} of ${targets.length}...`)
    }
    setStatus(pictureImportStatus(sheets.size, unmatched, [...failed]))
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
      <span className="sub">{status || 'Name each file after an enemy or hero (or a class).'}</span>
    </div>
  )
}
