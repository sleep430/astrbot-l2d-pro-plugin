import { readHitAreas, inferAreaAction } from '../src/shared/hitAreas'
import { describe, it, expect, vi } from 'vitest'
import {
  createClickController,
  normalizeLive2DClickSettings,
  inferClickZone,
  resolveClickAction
} from '../src/shared/modelClick'
import { IdleManager } from '../electron/services/idleManager'
const settings = normalizeLive2DClickSettings({ enabled: true })
const point = { x: 5, y: 110 }
const bounds = { top: 20, height: 200 }
const first = () => ({ motion: { group: 'tap_ears', index: 3 }, expression: 'happy' })
describe('desktop model interaction', () => {
  it('retains defaults and clamps legacy storage', () => {
    expect(normalizeLive2DClickSettings(null).enabled).toBe(false)
    expect(
      normalizeLive2DClickSettings({
        cooldownMs: -5,
        fadeMs: '6000',
        priority: 2.8,
        headRatio: 0,
        expressionAutoReturnSeconds: 'invalid'
      })
    ).toMatchObject({
      cooldownMs: 0,
      fadeMs: 5000,
      priority: 2,
      headRatio: 0.1,
      expressionAutoReturnSeconds: 3
    })
  })
  it('prefers named areas and uses the configured ratio on unknown areas', () => {
    expect(inferClickZone({ ...point, hitArea: { id: '', name: '右手' } }, settings, bounds)).toBe(
      'body'
    )
    expect(inferClickZone({ ...point, hitArea: { id: 'face', name: '' } }, settings)).toBe('head')
    expect(inferClickZone(point, settings, bounds)).toBe('head')
    expect(inferClickZone({ ...point, y: 111 }, settings, bounds)).toBe('body')
    expect(inferClickZone(point, settings, null)).toBe('body')
  })
  it('resolves the same fallback for preview and playback', () => {
    const expected = resolveClickAction(settings, 'head', first)
    expect(expected).toEqual({
      motion: { group: 'tap_ears', index: 3, priority: 2, loop: false },
      expression: { id: 'happy', fade: 200, fadeOut: 300, holdMs: 3000, resetPolicy: 'neutral' }
    })
    expect(createClickController().trigger(settings, point, bounds, first)).toEqual({
      ...expected,
      zone: 'head'
    })
  })
  it('leaves explicit expression-only actions alone and supports indefinite hold', () => {
    const fallback = vi.fn(first)
    const action = resolveClickAction(
      { ...settings, headExpression: 'smile', expressionAutoReturnEnabled: false },
      'head',
      fallback
    )
    expect(action.motion).toBeNull()
    expect(action.expression?.holdMs).toBeUndefined()
    expect(fallback).not.toHaveBeenCalled()
  })
  it('does not consume cooldown when empty or disabled, and resets across models', () => {
    let now = 0
    const clicks = createClickController(() => now)
    const click = (overrides = {}) =>
      clicks.trigger({ ...settings, ...overrides }, point, bounds, first)
    expect(click({ enabled: false })).toBeUndefined()
    expect(click({ headEnabled: false })).toBeUndefined()
    expect(click({ fallbackToFirst: false })).toBeUndefined()
    expect(click()).toBeDefined()
    expect(click()).toBeUndefined()
    expect(clicks.trigger(settings, { ...point, y: 130 }, bounds, first)?.zone).toBe('body')
    now = 800
    expect(click()).toBeDefined()
    clicks.reset()
    expect(click()).toBeDefined()
  })
  it('keeps underscores in idle motion groups', () => {
    const idle = new IdleManager()
    idle.setIdleMotions(['Idle_Sleep_7'])
    const play = vi.fn()
    idle.start(play)
    expect(play).toHaveBeenCalledWith('Idle_Sleep', 7, 1, true)
  })
})

describe('EX hit areas and saved click profiles', () => {
  const assets = {
    motionGroups: { TapBody: [{ index: 2, file: 'tap.motion3.json' }] },
    expressions: ['Smile']
  }
  const hitArea = { id: 'D4', name: 'Head' }
  const target = { ...point, hitArea }
  it('looks through EX choices and falls back to the first playable entry, respecting order', () => {
    const areas = readHitAreas([
      {
        Id: 'a',
        Name: 'Head',
        Order: 1,
        Motion: 'Bad',
        Choices: [{ Motion: { Group: 'TapBody', Index: 2 }, Expression: 'Smile' }]
      },
      { Id: 'b', Order: 10, Expression: 'Smile' }
    ])
    expect(areas.map(a => a.id)).toEqual(['b', 'a'])
    expect(inferAreaAction(areas[1], assets)).toEqual({
      motionGroup: 'TapBody',
      motionIndex: 2,
      expression: 'Smile'
    })
    expect(inferAreaAction(areas[0], assets)).toMatchObject({
      motionGroup: '',
      expression: 'Smile'
    })
  })
  it('matches motion files and groups by area name', () => {
    expect(
      inferAreaAction(readHitAreas([{ Id: 'a', Motion: 'folder/tap.motion3.json' }])[0], assets)
        ?.motionIndex
    ).toBe(2)
    expect(inferAreaAction({ id: 'a', name: 'Body' }, assets)?.motionGroup).toBe('TapBody')
  })
  it('restores v1.1.1 bindings by ID or label and inherits global return defaults', () => {
    for (const key of ['D4', 'Head']) {
      const stored = normalizeLive2DClickSettings({
        enabled: true,
        mode: 'hitArea',
        headEnabled: false,
        expressionReturnExpression: 'Rest',
        hitAreas: {
          [key]: { enabled: true, expression: 'Smile', fadeMs: 0, priority: 5, cooldownMs: 0 }
        }
      })
      const controller = createClickController(() => 1)
      for (let i = 0; i < 2; i++)
        expect(controller.trigger(stored, target, bounds, first, assets)).toMatchObject({
          area: 'Head',
          motion: null,
          expression: { id: 'Smile', returnExpression: 'Rest', fade: 0 }
        })
    }
  })
  it('distinguishes a disabled binding, a missed area and zone-only mode', () => {
    const stored = normalizeLive2DClickSettings({
      enabled: true,
      fallbackToZones: false,
      hitAreas: { D4: { enabled: false } }
    })
    const c = createClickController()
    expect(c.trigger(stored, target, bounds, first, assets)).toBeUndefined()
    expect(c.trigger(stored, point, bounds, first, assets)).toBeUndefined()
    expect(
      c.trigger({ ...stored, mode: 'zones' }, { ...target, y: 178 }, bounds, first, assets)?.zone
    ).toBe('body')
  })
  it('can reset an individual area to neutral despite a global return target', () => {
    const stored = normalizeLive2DClickSettings({
      enabled: true,
      expressionReturnExpression: 'Rest',
      hitAreas: { D4: { expression: 'Smile', returnExpression: '' } }
    })
    expect(
      createClickController().trigger(stored, target, bounds, first)?.expression?.returnExpression
    ).toBeUndefined()
  })
})
