// The GM's screen keeps every enemy's HP in line with the party size switch (logic/partySize.ts).
// Each enemy is changed once per switch position, so a refresh that still shows the old sheet
// can't scale it twice.
import { useEffect, useRef } from 'react'
import { partyFixes } from '../logic/partySize'
import type { Enemy } from '../logic/types'

export function usePartySize(on: boolean, five: boolean, enemies: Record<string, Enemy>, update: (id: string, p: Record<string, unknown>) => Promise<void>) {
  const done = useRef(new Map<string, boolean>())
  useEffect(() => {
    if (!on) return
    for (const [id, p] of partyFixes(enemies, five)) {
      if (done.current.get(id) === five) continue
      done.current.set(id, five)
      void update(id, p)
    }
  }, [on, five, enemies, update])
}
