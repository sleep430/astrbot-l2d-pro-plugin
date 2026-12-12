import { describe, it, expect } from 'vitest'
import {
  defaultExpressionFade,
  resolveExpressionMembers,
  normalizeExpressionRequest,
  cloneResolvedExpressionMembers
} from '../src/utils/cubism/expressionResolver'
import { parseExp3Text } from '../src/utils/cubism/exp3Parser'
import {
  normalizeProfileSemanticPresets,
  buildPresetAliasTags
} from '../electron/services/models/expressionProfile'
const names = ['grin', 'smile', 'wink']
const source = {
  resolveName: (id: unknown) => (names.includes(String(id)) ? String(id) : null),
  presets: { happy: ['missing', 'smile'] },
  files: names.map(name => ({ name, parsed: parseExp3Text('{"FadeInTime":0.5}', name, name) })),
  catalog: new Map(names.map(id => [id, { conflictGroups: [id === 'wink' ? 'eye' : 'mouth'] }]))
}
describe('expression resolver independent of WebGL', () => {
  it('prefers the heaviest expression then the latest when tied', () => {
    const members = resolveExpressionMembers(source, {
      combo: [{ id: 'smile', weight: 1 }, { id: 'wink' }, { id: 'grin' }]
    })
    expect(members.map(m => m.id)).toEqual(['wink', 'grin'])
    expect(
      resolveExpressionMembers(source, {
        combo: [{ id: 'smile' }, { id: 'grin', weight: 0.2 }]
      }).map(m => m.id)
    ).toEqual(['smile'])
  })
  it('resolves semantic presets, preserves zero and boosts low nonzero weights', () => {
    for (const weight of [0, 0.2, 1.8]) {
      const [member] = resolveExpressionMembers(source, { semantic: [{ tag: 'HAPPY', weight }] })
      expect(member.id).toBe('smile')
      expect(member.weight).toBe(weight === 0 ? 0 : weight < 1 ? 0.8 : 1)
    }
  })
  it('copies conflict groups and derives fade defaults', () => {
    const members = resolveExpressionMembers(source, normalizeExpressionRequest('wink'))
    const clone = cloneResolvedExpressionMembers(members)
    clone?.[0].conflictGroups.push('extra')
    expect(members[0].conflictGroups).toEqual(['eye'])
    expect(defaultExpressionFade(members, 'fadeInMs')).toBe(500)
    expect(defaultExpressionFade(members, 'fadeOutMs')).toBe(300)
  })
  it('normalizes persisted and edited expression assignments identically', () => {
    const presets = normalizeProfileSemanticPresets(
      { Happy: [' smile ', 'smile', 'missing'], sad: 'wink', unknown: 'grin' },
      new Set(names)
    )
    expect(buildPresetAliasTags(presets)).toEqual({ smile: ['happy'], wink: ['sad'] })
  })
})
