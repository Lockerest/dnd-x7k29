// The picture library at work: the GM's screen reads the library's index and gives
// every enemy and hero with no portrait, token icon or boss art of its own the
// library picture of its name (logic/pictureImport.ts, libraryFills). Each picture
// is tried once per sheet; a failed download is tried again on the next change.
import { useEffect, useRef, useState } from 'react'
import type { Db } from '../db/client'
import { libraryFills, type PicIndex } from '../logic/pictureImport'
import type { Character, Enemy } from '../logic/types'

export type AutoPictureActions = {
  setIcon: (key: string, data: string) => Promise<void>
  setPortrait: (id: string, data: string) => Promise<void>
  setBossArt: (id: string, data: string) => Promise<void>
}

/** Fills missing pictures from the library while `on` (the GM, live); returns a function that reads the library again. */
export function useAutoPictures(db: Db | null, on: boolean, enemies: Record<string, Enemy>, chars: Record<string, Character>, act: AutoPictureActions): () => void {
  const [index, setIndex] = useState<PicIndex | null>(null)
  const [ver, setVer] = useState(0)
  const tried = useRef(new Set<string>())
  useEffect(() => {
    if (!db || !on) return
    db.get<PicIndex>('piclibx').then(
      (i) => setIndex(i ?? {}),
      () => {},
    )
  }, [db, on, ver])
  useEffect(() => {
    if (!db || !on || !index) return
    for (const f of libraryFills(index, enemies, chars)) {
      const k = `${f.key}|${f.kind}|${f.slug}`
      if (tried.current.has(k)) continue
      tried.current.add(k)
      db.get<{ data?: string }>(`piclib/${f.slug}/${f.kind}`).then(
        (d) => {
          if (!d?.data) return
          const id = f.key.slice(2)
          return f.kind === 'icon' ? act.setIcon(f.key, d.data) : f.kind === 'portrait' ? act.setPortrait(id, d.data) : act.setBossArt(id, d.data)
        },
        () => void tried.current.delete(k),
      )
    }
  }, [db, on, index, enemies, chars, act])
  return () => setVer((v) => v + 1)
}
