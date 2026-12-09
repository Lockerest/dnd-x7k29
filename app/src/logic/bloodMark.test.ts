import { describe, expect, it } from 'vitest'
import { markEnd, marked } from './bloodMark'
import type { Initiative } from './initiative'

const go = (r: number): Initiative => ({ ph: 'go', t: 0, r, l: [] })

describe('Blood Mark', () => {
  it('lasts 3 rounds from the round it was cast (round 1 outside combat)', () => {
    expect(markEnd(null)).toBe(3)
    expect(markEnd(go(4))).toBe(6)
    expect(markEnd({ ph: 'roll', t: 0, r: 2, l: [] })).toBe(3)
  })
  it('holds only on the marked, standing enemy until it ends', () => {
    const c = { name: 'M', bm: 'w', bmr: 3 }
    expect(marked(c, 'w', { name: 'W', hp: 10 }, null)).toBe(true)
    expect(marked(c, 'w', { name: 'W', hp: 10 }, go(3))).toBe(true)
    expect(marked(c, 'w', { name: 'W', hp: 10 }, go(4))).toBe(false)
    expect(marked(c, 'w', { name: 'W', hp: 0 }, null)).toBe(false)
    expect(marked(c, 'w', undefined, null)).toBe(false)
    expect(marked(c, 'x', { name: 'W', hp: 10 }, null)).toBe(false)
    expect(marked({ name: 'M', bm: 'w' }, 'w', { name: 'W', hp: 10 }, null)).toBe(false)
  })
})
