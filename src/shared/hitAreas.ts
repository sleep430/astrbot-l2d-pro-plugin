import type { CubismHitAreaInfo, CubismModelInfo } from '@/utils/cubism'

type ObjectLike = Record<string, unknown>
function record(value: unknown): ObjectLike {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as ObjectLike) : {}
}
function nameOf(value: unknown): string {
  const obj = record(value)
  const name = typeof value === 'object' ? (obj.Name ?? obj.Id ?? obj.Group ?? obj.File) : value
  return typeof name === 'string' || typeof name === 'number' ? String(name).trim() : ''
}
function actions(raw: unknown, depth = 0): NonNullable<CubismHitAreaInfo['actions']> {
  if (depth > 5 || !raw) return []
  if (Array.isArray(raw)) return raw.flatMap(item => actions(item, depth + 1))
  const entry = record(raw)
  const motion = entry.Motion ?? entry.motion ?? entry.MotionGroup
  const expression = entry.Expression ?? entry.expression
  const index = Number(entry.MotionIndex ?? record(motion).Index ?? entry.Index)
  const group = nameOf(motion)
  const id = nameOf(expression)
  const result =
    group || id
      ? [{ group, id, index: Number.isInteger(index) && index >= 0 ? index : undefined }]
      : []
  const choices = entry.Choices ?? record(motion).Choices ?? record(expression).Choices
  const next = Array.isArray(choices) ? choices : Object.values(record(choices))
  return [
    ...result,
    ...actions(next, depth + 1),
    ...actions(entry.Actions, depth + 1),
    ...(Array.isArray(motion) ? motion.flatMap(item => actions({ Motion: item }, depth + 1)) : []),
    ...(Array.isArray(expression)
      ? expression.flatMap(item => actions({ Expression: item }, depth + 1))
      : [])
  ]
}
export function readHitAreas(value: unknown): CubismHitAreaInfo[] {
  if (!Array.isArray(value)) return []
  return value
    .flatMap((raw, index) => {
      const obj = record(raw)
      const id = nameOf(obj.Id ?? obj.ID ?? obj.id)
      if (!id) return []
      const order = Number(obj.Order)
      return [
        {
          id,
          name: nameOf(obj.Name ?? obj.name) || id,
          order: Number.isFinite(order) ? order : index,
          actions: actions(obj)
        }
      ]
    })
    .sort((a, b) => b.order - a.order)
}
const key = (s: string) =>
  s
    .split(/[/\\]/)
    .pop()!
    .replace(/\.(motion3|exp3)\.json$/i, '')
    .toLowerCase()
export type ClickAssets = Pick<
  CubismModelInfo,
  'motionGroups' | 'expressions' | 'expressionCatalog'
>
export function inferAreaAction(area: CubismHitAreaInfo, assets: ClickAssets) {
  const groups = Object.keys(assets.motionGroups).filter(
    group => assets.motionGroups[group]?.length
  )
  for (const candidate of area.actions ?? []) {
    const alias = assets.expressionCatalog?.find(item =>
      item.aliases.some(a => key(a) === key(candidate.id))
    )
    const expression =
      assets.expressions.find(id => key(id) === key(candidate.id)) ?? alias?.id ?? ''
    const result = { motionGroup: '', motionIndex: 0, expression }
    if (candidate.group) {
      const group = groups.find(g => key(g) === key(candidate.group))
      if (group) {
        const entry =
          assets.motionGroups[group].find(m => m.index === candidate.index) ??
          assets.motionGroups[group][0]
        return { ...result, motionGroup: group, motionIndex: entry.index }
      }
      for (const g of groups) {
        const match = assets.motionGroups[g].find(
          m =>
            key(m.file) === key(candidate.group) ||
            key(g + '_' + String(m.index).padStart(2, '0')) === key(candidate.group)
        )
        if (match) return { ...result, motionGroup: g, motionIndex: match.index }
      }
    }
    if (expression) return result
  }
  const labels = [area.name, area.id, ...(area.actions ?? []).map(a => a.group)]
    .filter(Boolean)
    .map(key)
  const guess = groups.find(g =>
    labels.some(s => s.length >= 2 && (key(g).includes(s) || s.includes(key(g))))
  )
  return guess
    ? { motionGroup: guess, motionIndex: assets.motionGroups[guess][0].index, expression: '' }
    : undefined
}
