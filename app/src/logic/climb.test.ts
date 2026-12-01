import { describe, expect, it } from 'vitest'
import { climbBonus, climbHurt, climbInfo, climbNote } from './climb'

describe('climbing', () => {
  it('only 3x3 and bigger, with a spot when the creature has one, and DC 10 + its attack bonus', () => {
    expect(climbInfo({ name: 'Wolf', sz: 2, ab: 4 })).toEqual({ ok: false, dc: 14 })
    expect(climbInfo({ name: 'Something New', sz: 3 })).toEqual({ ok: true, dc: 14 })
    expect(climbInfo({ name: 'Insomnia Beast', sz: 3, ab: 5 })).toEqual({ ok: true, dc: 15, spot: 'its back; easiest while it still sleeps.' })
    expect(climbInfo({ name: 'Aldrich, Devourer of Gods', sz: 3, ab: 7 }).ok).toBe(false)
    expect(climbInfo({ sz: 3 }).ok).toBe(true)
    expect(climbInfo({ name: 'Imp' }).ok).toBe(false)
  })
  it('the Nameless King only on his dragon (4x4); Cadmus only once his throne wakes', () => {
    expect(climbInfo({ name: 'The Nameless King', sz: 4, ab: 7 }).ok).toBe(true)
    expect(climbInfo({ name: 'The Nameless King', sz: 3, ab: 7 }).ok).toBe(false)
    expect(climbInfo({ name: 'Cadmus the Exhumed', sz: 3 }).ok).toBe(false)
    expect(climbInfo({ name: 'Cadmus, the Throne Awake', sz: 3 }).ok).toBe(true)
    expect(climbInfo({ name: "Odi'ram, Unbound", sz: 4 }).spot).toMatch(/1 Ember and take 1d6 fire/)
  })
  it('the hurt: none on a success, 1d6 per 5 points missed, at most 3d6', () => {
    expect([climbHurt(15, 15), climbHurt(14, 15), climbHurt(10, 15), climbHurt(9, 15), climbHurt(0, 20)]).toEqual([0, 1, 1, 2, 3])
  })
  it('the bonus is the better of STR and DEX, plus proficiency', () => {
    expect(climbBonus({ name: 'A', str: 8, dex: 16, level: 5 })).toBe(6)
    expect(climbBonus({ name: 'A' })).toBe(2)
  })
  it('the note names the spot when there is one', () => {
    expect(climbNote({ ok: true, dc: 14 })).not.toMatch(/Climb spot/)
    expect(climbNote({ ok: true, dc: 14, spot: 'its back.' })).toMatch(/Climb spot: its back\.$/)
  })
})
