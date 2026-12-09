import { describe, expect, it } from 'vitest'
import { attackPenalty, condPills, condsIn, dots, failClause, FREE, has, hitClause, inflict, setCond, tickConds } from './conditions'

describe('conditions from a move', () => {
  it('reads what a failed save gives, not what a success avoids', () => {
    expect(failClause('No attack roll. DEX save: fail = full damage and knocked prone; save = half, not prone.')).toBe('DEX save: fail = full damage and knocked prone')
    expect(failClause('CON save or slowed (half movement) until the end of their next turn.')).toMatch(/slowed/)
    expect(failClause('A plain hit.')).toBe('')
    expect(hitClause('Attack roll. On a hit: damage and poisoned. Then more.')).toBe('On a hit: damage and poisoned.')
    expect(hitClause('Attack roll.')).toBe('')
  })
  it('names the conditions and how long they last', () => {
    expect(condsIn('CON save or slowed and poisoned until the end of their next turn')).toEqual({ list: ['slowed', 'poisoned'], n: 1 })
    expect(condsIn('fail, damage and silenced for 2 turns')).toEqual({ list: ['silenced'], n: 2 })
    expect(condsIn('Rotting for three rounds')).toEqual({ list: ['rotting'], n: 3 })
    expect(condsIn('restrained until they break free')).toEqual({ list: ['restrained'], n: FREE })
    expect(condsIn('half damage, not prone; a prone or restrained hero gets no save')).toEqual({ list: [], n: 1 })
    expect(condsIn('frightened, blinded, burning 1d6, staggered, knocked prone, grabbed').list).toEqual(['restrained', 'frightened', 'blinded', 'burning', 'staggered', 'prone'])
  })
})

describe('conditions on a hero', () => {
  it('inflicts (prone is its own flag), counts down and ends', () => {
    expect(inflict(null, ['slowed', 'prone'], 2)).toEqual([{ pr: true, cd: { slowed: 2 } }, 'slowed, prone'])
    expect(inflict({ slowed: 3 }, ['slowed'], 1)).toEqual([{ cd: { slowed: 3 } }, 'slowed'])
    expect(inflict(undefined, ['prone'], 1)).toEqual([{ pr: true }, 'prone'])
    expect(tickConds({ slowed: 1, poisoned: 0 })).toEqual({ cd: { slowed: 0 }, ended: ['poisoned'] })
    expect(tickConds({ poisoned: 0 })).toEqual({ cd: null, ended: ['poisoned'] })
    expect(tickConds(null)).toEqual({ cd: null, ended: [] })
  })
  it('penalties, pills, damage over time and the GM switch', () => {
    const c = { cd: { poisoned: 1, blinded: 0, restrained: FREE, rotting: 1 } }
    expect(has(c, 'poisoned')).toBe(true)
    expect(has({}, 'poisoned')).toBe(false)
    expect(attackPenalty(c)).toBe('poisoned, blinded')
    expect(attackPenalty({})).toBe('')
    expect(condPills(c)).toEqual(['Poisoned · disadvantage on attacks', 'Restrained · speed 0 · until free', 'Blinded · disadvantage on attacks', 'Rotting · 1d6 each round, no healing'])
    expect(dots({ rotting: 0, burning: 1 })).toEqual(['rotting', 'burning'])
    expect(dots(null)).toEqual([])
    expect(setCond({}, 'slowed', true)).toEqual([{ cd: { slowed: 1 } }, 'Slowed (GM)'])
    expect(setCond({ cd: { slowed: 1, poisoned: 1 } }, 'slowed', false)).toEqual([{ cd: { poisoned: 1 } }, 'No longer slowed'])
    expect(setCond({ cd: { slowed: 1 } }, 'slowed', false)).toEqual([{ cd: null }, 'No longer slowed'])
    expect(setCond({}, 'slowed', false)).toEqual([{ cd: null }, 'No longer slowed'])
  })
})
