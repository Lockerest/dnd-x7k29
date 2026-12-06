import { describe, expect, it } from 'vitest'
import { moveText, reactionWindow } from './solo'

const sets = {
  'A: one': [
    { name: 'Bite', dice: '1d6', range: 1, target: 's' as const, text: 'A bites.' },
    { name: 'Howl', dice: '0', range: 3, target: 'a' as const, text: 'A howls.' },
  ],
  'B: two': [
    { name: 'Bite', dice: '2d6', range: 1, target: 's' as const, text: 'B bites.' },
    { name: 'Claw', dice: '1d8', range: 1, target: 's' as const },
  ],
}

describe('solo helpers', () => {
  it("finds a move's text in the set that holds all the monster's moves, else any set", () => {
    expect(moveText(['Bite', 'Claw'], 'Bite', sets)).toBe('B bites.')
    expect(moveText(['Bite', 'Howl'], 'Bite', sets)).toBe('A bites.')
    expect(moveText(['Bite', 'Zap'], 'Bite', sets)).toBe('A bites.')
    expect(moveText(['Claw'], 'Claw', sets)).toBe('')
    expect(moveText([], 'Nothing', sets)).toBe('')
    expect(moveText(['Rusted Cleave'], 'Rusted Cleave')).toContain('parried')
  })
  it('gives a solo player more time to react', () => {
    expect(reactionWindow(true)).toBe(12000)
    expect(reactionWindow(false)).toBe(3500)
  })
})
