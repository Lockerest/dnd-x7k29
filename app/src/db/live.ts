// Faster sync between screens. Every save also stamps meta/tick; every screen
// follows meta/tick live (Firebase streaming) and refreshes the moment it
// changes, instead of waiting for the next 3-second poll (kept as a fallback).
import type { Db } from './client'
import { subscribe, type EventSourceFactory } from './stream'

export const TICK = 'meta/tick'

/** The same database, but each save is followed by a stamp on meta/tick. */
export function withPoke(db: Db): Db {
  const poke = () => void db.put(TICK, { '.sv': 'timestamp' }).catch(() => {})
  const after =
    <A extends unknown[], R>(f: (...a: A) => Promise<R>) =>
    async (...a: A): Promise<R> => {
      const r = await f(...a)
      poke()
      return r
    }
  return { ...db, put: after(db.put), patch: after(db.patch), post: after(db.post), del: after(db.del) }
}

/** Calls onPoke whenever any screen saves. Does nothing where the browser has no EventSource. */
export function watchPokes(db: Db, onPoke: () => void, open?: EventSourceFactory): () => void {
  if (!open && typeof EventSource === 'undefined') return () => {}
  return subscribe(db.url(TICK), () => onPoke(), open)
}
