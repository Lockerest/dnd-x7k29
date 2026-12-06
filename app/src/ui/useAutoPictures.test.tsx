// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Db } from '../db/client'
import { useAutoPictures } from './useAutoPictures'

afterEach(cleanup)

function db(answers: Record<string, unknown>) {
  const get = vi.fn(async (p: string) => {
    const a = answers[p]
    if (a instanceof Error) throw a
    return a ?? null
  })
  return { d: { get } as unknown as Db, get }
}
const flush = () => act(async () => void (await new Promise((r) => setTimeout(r, 0))))
const acts = () => ({ setIcon: vi.fn(async () => {}), setPortrait: vi.fn(async () => {}), setBossArt: vi.fn(async () => {}) })

describe('useAutoPictures', () => {
  it('gives sheets with no picture the library picture of their name, once each', async () => {
    const answers: Record<string, unknown> = {
      piclibx: { wolf: { portrait: 1, icon: 1, art: 1 } },
      'piclib/wolf/portrait': { data: 'P' },
      'piclib/wolf/icon': { data: 'I' },
      'piclib/wolf/art': {},
    }
    const { d, get } = db(answers)
    const a = acts()
    const enemies = { w: { name: 'Wolf' } } as never
    const { rerender, result } = renderHook(({ e }) => useAutoPictures(d, true, e, {}, a), { initialProps: { e: enemies } })
    await flush()
    expect(a.setPortrait).toHaveBeenCalledWith('w', 'P')
    expect(a.setIcon).toHaveBeenCalledWith('e:w', 'I')
    expect(a.setBossArt).not.toHaveBeenCalled() // no data saved for it
    const n = get.mock.calls.length
    rerender({ e: { w: { name: 'Wolf' } } as never })
    await flush()
    expect(get.mock.calls.length).toBe(n) // not asked twice
    // Reading the library again after an import.
    act(() => result.current())
    await flush()
    expect(get.mock.calls.length).toBe(n + 1)
  })

  it('a failed download is tried again on the next change; boss art; nothing while off or without a library', async () => {
    const answers: Record<string, unknown> = { piclibx: { wolf: { art: 1 } }, 'piclib/wolf/art': new Error('offline') }
    const { d } = db(answers)
    const a = acts()
    const { rerender } = renderHook(({ e }) => useAutoPictures(d, true, e, {}, a), { initialProps: { e: { w: { name: 'Wolf' } } as never } })
    await flush()
    expect(a.setBossArt).not.toHaveBeenCalled()
    answers['piclib/wolf/art'] = { data: 'A' }
    rerender({ e: { w: { name: 'Wolf' } } as never })
    await flush()
    expect(a.setBossArt).toHaveBeenCalledWith('w', 'A')

    const off = db({ piclibx: new Error('x') })
    renderHook(() => useAutoPictures(off.d, true, {}, {}, acts()))
    renderHook(() => useAutoPictures(null, true, {}, {}, acts()))
    const idle = db({})
    renderHook(() => useAutoPictures(idle.d, false, {}, {}, acts()))
    await flush()
    expect(idle.get).not.toHaveBeenCalled()
    const empty = db({})
    renderHook(() => useAutoPictures(empty.d, true, {}, {}, acts()))
    await flush()
    expect(empty.get).toHaveBeenCalledWith('piclibx')
  })
})
