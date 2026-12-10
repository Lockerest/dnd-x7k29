import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Db } from './client'
import { TICK, watchPokes, withPoke } from './live'
import type { ES } from './stream'

const fake = () => {
  const calls: string[] = []
  const db: Db = {
    pin: 't',
    url: (p) => `u/${p}`,
    get: async () => null,
    keys: async () => [],
    put: async (p, v) => void calls.push(`PUT ${p} ${JSON.stringify(v)}`),
    patch: async (p) => void calls.push(`PATCH ${p}`),
    post: async (p) => (calls.push(`POST ${p}`), 'k1'),
    del: async (p) => void calls.push(`DELETE ${p}`),
  }
  return { db, calls }
}

class FakeES implements ES {
  static last: FakeES
  handlers: Record<string, (e: MessageEvent) => void> = {}
  onerror: ((e: Event) => void) | null = null
  closed = false
  url: string
  constructor(url: string) {
    this.url = url
    FakeES.last = this
  }
  addEventListener(k: string, f: (e: MessageEvent) => void) {
    this.handlers[k] = f
  }
  close() {
    this.closed = true
  }
}

afterEach(() => vi.unstubAllGlobals())

describe('withPoke', () => {
  it('stamps meta/tick after every save, keeping results', async () => {
    const { db, calls } = fake()
    const d = withPoke(db)
    await d.put('chars/a', 1)
    await d.patch('enemies/b', { hp: 2 })
    await expect(d.post('rolls', {})).resolves.toBe('k1')
    await d.del('maps/c')
    await d.get('chars')
    await new Promise((r) => setTimeout(r, 0))
    const tick = `PUT ${TICK} {".sv":"timestamp"}`
    expect(calls).toEqual(['PUT chars/a 1', tick, 'PATCH enemies/b', tick, 'POST rolls', tick, 'DELETE maps/c', tick])
  })
  it('counts saves: -1 while one is in flight, then a new number', async () => {
    const { db } = fake()
    let done = () => {}
    const d = withPoke({ ...db, patch: () => new Promise((r) => (done = () => r(undefined))) })
    expect(d.writes!()).toBe(0)
    const p = d.patch('enemies/b', { hp: 2 })
    expect(d.writes!()).toBe(-1)
    done()
    await p
    expect(d.writes!()).toBe(1)
  })
  it('a failed stamp is ignored; a failed save stamps nothing', async () => {
    const { db } = fake()
    const put = vi.fn(async (p: string) => {
      if (p === TICK) throw new Error('offline')
    })
    const d = withPoke({ ...db, put, patch: async () => Promise.reject(new Error('no')) })
    await d.put('x', 1)
    await expect(d.patch('y', {})).rejects.toThrow('no')
    await new Promise((r) => setTimeout(r, 0))
    expect(put).toHaveBeenCalledTimes(2)
  })
})

describe('watchPokes', () => {
  it('follows meta/tick and calls back on every change', () => {
    const { db } = fake()
    const poke = vi.fn()
    const stop = watchPokes(db, poke, (u) => new FakeES(u))
    const es = FakeES.last
    expect(es.url).toBe(`u/${TICK}`)
    es.handlers.put!(new MessageEvent('put', { data: JSON.stringify({ path: '/', data: 1 }) }))
    es.handlers.put!(new MessageEvent('put', { data: JSON.stringify({ path: '/', data: 2 }) }))
    expect(poke).toHaveBeenCalledTimes(2)
    stop()
    expect(es.closed).toBe(true)
  })
  it('does nothing without EventSource, and uses the browser one when there is', () => {
    const { db } = fake()
    vi.stubGlobal('EventSource', undefined)
    watchPokes(db, () => {})()
    vi.stubGlobal('EventSource', FakeES)
    watchPokes(db, () => {})()
    expect(FakeES.last.url).toBe(`u/${TICK}`)
  })
})
