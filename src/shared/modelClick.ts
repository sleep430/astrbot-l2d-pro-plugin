import { inferAreaAction, type ClickAssets } from './hitAreas'
import type { CubismHitAreaInfo } from '@/utils/cubism'
export const LIVE2D_CLICK_INTERACTION_SETTINGS_KEY = 'live2d_click_interaction_settings'

export type Live2DClickZone = 'head' | 'body'

export type AreaBinding = {
  enabled: boolean
  motionGroup: string
  motionIndex: number
  expression: string
  cooldownMs?: number
  priority?: number
  fadeMs?: number
  returnExpression?: string
}
export type Live2DClickSettings = {
  mode: 'hitArea' | 'zones'
  fallbackToZones: boolean
  hitAreas: Record<string, AreaBinding>
  expressionReturnExpression: string
  enabled: boolean
  headEnabled: boolean
  bodyEnabled: boolean
  headMotionGroup: string
  headMotionIndex: number
  headExpression: string
  bodyMotionGroup: string
  bodyMotionIndex: number
  bodyExpression: string
  cooldownMs: number
  fadeMs: number
  priority: number
  expressionAutoReturnEnabled: boolean
  expressionAutoReturnSeconds: number
  expressionReturnFadeMs: number
  showToast: boolean
  fallbackToFirst: boolean
  headRatio: number
}

export type Live2DModelClickPayload = {
  x: number
  y: number
  hitArea?: CubismHitAreaInfo | null
}

export function createDefaultLive2DClickSettings(): Live2DClickSettings {
  return {
    mode: 'hitArea',
    fallbackToZones: true,
    hitAreas: {},
    expressionReturnExpression: '',
    enabled: false,
    headEnabled: true,
    bodyEnabled: true,
    headMotionGroup: '',
    headMotionIndex: 0,
    headExpression: '',
    bodyMotionGroup: '',
    bodyMotionIndex: 0,
    bodyExpression: '',
    cooldownMs: 800,
    fadeMs: 200,
    priority: 2,
    expressionAutoReturnEnabled: true,
    expressionAutoReturnSeconds: 3,
    expressionReturnFadeMs: 300,
    showToast: false,
    fallbackToFirst: true,
    headRatio: 0.45
  }
}

export function normalizeLive2DClickSettings(value: unknown): Live2DClickSettings {
  const defaults = createDefaultLive2DClickSettings()
  const source = value && typeof value === 'object' ? (value as Partial<Live2DClickSettings>) : {}

  return {
    ...defaults,
    mode: source.mode === 'zones' ? 'zones' : 'hitArea',
    fallbackToZones: source.fallbackToZones !== false,
    expressionReturnExpression: String(source.expressionReturnExpression ?? ''),
    hitAreas: Object.fromEntries(
      Object.entries(source.hitAreas ?? {})
        .filter(([, a]) => a && typeof a === 'object')
        .map(([key, a]) => [
          key,
          {
            enabled: a.enabled !== false,
            motionGroup: String(a.motionGroup ?? ''),
            motionIndex: Math.floor(finiteNumber(a.motionIndex, 0, 0, 999)),
            expression: String(a.expression ?? ''),
            priority:
              a.priority == null ? undefined : Math.floor(finiteNumber(a.priority, 2, 0, 5)),
            fadeMs: a.fadeMs == null ? undefined : finiteNumber(a.fadeMs, 200, 0, 5000),
            cooldownMs:
              a.cooldownMs == null ? undefined : finiteNumber(a.cooldownMs, 800, 0, 60000),
            returnExpression:
              typeof a.returnExpression === 'string' ? a.returnExpression : undefined
          }
        ])
    ),
    enabled: Boolean(source.enabled ?? defaults.enabled),
    headEnabled: Boolean(source.headEnabled ?? defaults.headEnabled),
    bodyEnabled: Boolean(source.bodyEnabled ?? defaults.bodyEnabled),
    headMotionGroup: String(source.headMotionGroup ?? defaults.headMotionGroup),
    headMotionIndex: Math.floor(
      finiteNumber(source.headMotionIndex, defaults.headMotionIndex, 0, 999)
    ),
    headExpression: String(source.headExpression ?? defaults.headExpression),
    bodyMotionGroup: String(source.bodyMotionGroup ?? defaults.bodyMotionGroup),
    bodyMotionIndex: Math.floor(
      finiteNumber(source.bodyMotionIndex, defaults.bodyMotionIndex, 0, 999)
    ),
    bodyExpression: String(source.bodyExpression ?? defaults.bodyExpression),
    cooldownMs: Math.floor(finiteNumber(source.cooldownMs, defaults.cooldownMs, 0, 60000)),
    fadeMs: Math.floor(finiteNumber(source.fadeMs, defaults.fadeMs, 0, 5000)),
    priority: Math.floor(finiteNumber(source.priority, defaults.priority, 0, 5)),
    expressionAutoReturnEnabled: Boolean(
      source.expressionAutoReturnEnabled ?? defaults.expressionAutoReturnEnabled
    ),
    expressionAutoReturnSeconds: finiteNumber(
      source.expressionAutoReturnSeconds,
      defaults.expressionAutoReturnSeconds,
      0,
      120
    ),
    expressionReturnFadeMs: Math.floor(
      finiteNumber(source.expressionReturnFadeMs, defaults.expressionReturnFadeMs, 0, 5000)
    ),
    showToast: Boolean(source.showToast ?? defaults.showToast),
    fallbackToFirst: Boolean(source.fallbackToFirst ?? defaults.fallbackToFirst),
    headRatio: finiteNumber(source.headRatio, defaults.headRatio, 0.1, 0.9)
  }
}

export function loadLive2DClickSettings(): Live2DClickSettings {
  try {
    const raw = localStorage.getItem(LIVE2D_CLICK_INTERACTION_SETTINGS_KEY)
    return normalizeLive2DClickSettings(raw ? JSON.parse(raw) : null)
  } catch (error) {
    console.warn('[主窗口] 读取 Live2D 点击交互配置失败:', error)
    return createDefaultLive2DClickSettings()
  }
}

function finiteNumber(value: unknown, fallback: number, min: number, max: number): number {
  const numeric = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(numeric)) {
    return fallback
  }
  return Math.min(max, Math.max(min, numeric))
}

export function inferClickZone(
  payload: Live2DModelClickPayload,
  settings: Live2DClickSettings,
  bounds?: { top: number; height: number } | null
): Live2DClickZone {
  const hitAreaText = `${payload.hitArea?.id ?? ''} ${payload.hitArea?.name ?? ''}`.toLowerCase()
  if (/head|face|hair|eye|mouth|cheek|头|脸|面|眼|口|发|髪/.test(hitAreaText)) {
    return 'head'
  }
  if (/body|torso|arm|hand|chest|waist|身体|体|手|臂|胸|腰/.test(hitAreaText)) {
    return 'body'
  }

  if (bounds && bounds.height > 0) {
    return payload.y <= bounds.top + bounds.height * settings.headRatio ? 'head' : 'body'
  }

  return 'body'
}

export function expressionForClick(id: string, settings: Live2DClickSettings) {
  const returning = settings.expressionAutoReturnEnabled && settings.expressionAutoReturnSeconds > 0
  return {
    id,
    fade: settings.fadeMs,
    fadeOut: settings.expressionReturnFadeMs,
    holdMs: returning ? Math.round(settings.expressionAutoReturnSeconds * 1000) : undefined,
    ...(returning && settings.expressionReturnExpression
      ? { returnExpression: settings.expressionReturnExpression }
      : {}),
    resetPolicy: 'neutral' as const
  }
}

export function areaBinding(
  area: CubismHitAreaInfo,
  settings: Live2DClickSettings,
  assets: ClickAssets
): AreaBinding | undefined {
  const existing = settings.hitAreas[area.id] ?? settings.hitAreas[area.name]
  if (existing && typeof existing === 'object') return existing
  const inferred = inferAreaAction(area, assets)
  return inferred ? { enabled: true, ...inferred } : undefined
}

export function resolveClickAction(
  settings: Live2DClickSettings,
  zone: Live2DClickZone,
  fallback: () => { motion?: { group: string; index: number }; expression?: string }
) {
  let group = settings[`${zone}MotionGroup`]
  let index = settings[`${zone}MotionIndex`]
  let id = settings[`${zone}Expression`]
  if (!group && !id && settings.fallbackToFirst) {
    const first = fallback()
    group = first.motion?.group ?? ''
    index = first.motion?.index ?? 0
    id = first.expression ?? ''
  }
  return {
    motion: group ? { group, index, priority: settings.priority, loop: false } : null,
    expression: id ? expressionForClick(id, settings) : null
  }
}

export function createClickController(now = Date.now) {
  const lastClick = new Map<string, number>()
  function trigger(
    settings: Live2DClickSettings,
    payload: Live2DModelClickPayload,
    bounds: Parameters<typeof inferClickZone>[2],
    fallback: Parameters<typeof resolveClickAction>[2],
    assets: ClickAssets = { motionGroups: {}, expressions: [] }
  ) {
    if (!settings.enabled) return
    const area = settings.mode === 'hitArea' ? payload.hitArea : null
    if (settings.mode === 'hitArea' && !area && !settings.fallbackToZones) return
    const zone = inferClickZone({ ...payload, hitArea: area }, settings, bounds)
    const binding = area ? areaBinding(area, settings, assets) : undefined
    if (binding ? !binding.enabled : !settings[`${zone}Enabled`]) return
    const key = area ? 'area:' + area.id : zone
    const time = now()
    const previous = lastClick.get(key)
    if (previous !== undefined && time - previous < (binding?.cooldownMs ?? settings.cooldownMs))
      return
    const effective = binding
      ? {
          ...settings,
          [zone + 'MotionGroup']: binding.motionGroup,
          [zone + 'MotionIndex']: binding.motionIndex,
          [zone + 'Expression']: binding.expression,
          priority: binding.priority ?? settings.priority,
          fadeMs: binding.fadeMs ?? settings.fadeMs,
          expressionReturnExpression:
            binding.returnExpression ?? settings.expressionReturnExpression
        }
      : settings
    const action = resolveClickAction(effective, zone, fallback)
    if (!action.motion && !action.expression) return
    lastClick.set(key, time)
    return { zone, ...action, ...(area ? { area: area.name || area.id } : {}) }
  }
  return { trigger, reset: () => lastClick.clear() }
}
