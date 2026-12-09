import { describe, expect, it } from 'vitest'
import { partyFixes } from './partySize'

describe('party of 5', () => {
  it('raises HP 25% once, keeps damage in proportion, and undoes it for 4', () => {
    const e = { a: { name: 'A', hp: 400, max: 400 }, b: { name: 'B', hp: 200, max: 400 }, c: { name: 'C', hp: 500, max: 500, p5: 1 }, d: { name: 'D' } }
    expect(partyFixes(e, true)).toEqual([
      ['a', { max: 500, hp: 500, p5: 1 }],
      ['b', { max: 500, hp: 250, p5: 1 }],
    ])
    expect(partyFixes(e, false)).toEqual([['c', { max: 400, hp: 400, p5: null }]])
    expect(partyFixes({ x: { name: 'X', max: 400 } }, true)).toEqual([['x', { max: 500, hp: 0, p5: 1 }]])
  })
})
