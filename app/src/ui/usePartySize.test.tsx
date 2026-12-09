// @vitest-environment jsdom
import { cleanup, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Enemy } from '../logic/types'
import { usePartySize } from './usePartySize'

afterEach(cleanup)

describe('usePartySize', () => {
  it('changes each enemy once per switch position, only while on', () => {
    const update = vi.fn(async () => {})
    const enemies: Record<string, Enemy> = { a: { name: 'A', hp: 400, max: 400 } }
    const r = renderHook(({ on, five, en }) => usePartySize(on, five, en, update), { initialProps: { on: false, five: true, en: enemies } })
    expect(update).not.toHaveBeenCalled()
    r.rerender({ on: true, five: true, en: enemies })
    r.rerender({ on: true, five: true, en: { ...enemies } }) // a refresh still showing the old sheet
    expect(update).toHaveBeenCalledTimes(1)
    expect(update).toHaveBeenCalledWith('a', { max: 500, hp: 500, p5: 1 })
    r.rerender({ on: true, five: false, en: { a: { name: 'A', hp: 500, max: 500, p5: 1 } } })
    expect(update).toHaveBeenLastCalledWith('a', { max: 400, hp: 400, p5: null })
  })
})
