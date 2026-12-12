import type {
  CubismExpressionComboItem,
  CubismExpressionRequest,
  CubismExpressionSemanticItem
} from './index'
import type { ParsedExpressionFile } from './exp3Parser'
const SEMANTIC_EXPRESSION_MIN_WEIGHT = 0.8
export type ResolvedExpressionMember = {
  id: string
  weight: number
  order: number
  parsed: ParsedExpressionFile
  conflictGroups: string[]
}

export function normalizeExpressionRequest(
  expression: string | number | CubismExpressionRequest
): CubismExpressionRequest {
  if (typeof expression === 'string' || typeof expression === 'number') {
    return { id: expression }
  }
  return expression ?? {}
}

export function normalizeExpressionWeight(value: unknown, fallback = 1): number {
  const weight = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(weight)) {
    return fallback
  }
  return Math.min(Math.max(weight, 0), 1)
}

export function normalizeSemanticExpressionWeight(value: unknown, fallback = 1): number {
  const weight = normalizeExpressionWeight(value, fallback)
  if (weight <= 0) {
    return 0
  }
  return Math.max(weight, SEMANTIC_EXPRESSION_MIN_WEIGHT)
}

export function cloneResolvedExpressionMembers(
  members: ResolvedExpressionMember[] | null | undefined
): ResolvedExpressionMember[] | null {
  if (!members?.length) {
    return null
  }

  return members.map(member => ({
    ...member,
    conflictGroups: [...member.conflictGroups]
  }))
}

export function normalizeExpressionFadeMs(value: unknown, fallback: number): number {
  const fadeMs = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(fadeMs)) {
    return fallback
  }
  return Math.max(0, Math.floor(fadeMs))
}

export function defaultExpressionFade(
  members: ResolvedExpressionMember[],
  key: 'fadeInMs' | 'fadeOutMs'
) {
  const times = members
    .map(({ parsed }) => parsed[key])
    .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
  return times.length ? Math.max(...times) : 300
}

interface ExpressionSource {
  resolveName: (id: string | number | undefined) => string | null
  presets: Record<string, string[]>
  files: ReadonlyArray<{ name: string; parsed?: ParsedExpressionFile }>
  catalog: ReadonlyMap<string, { conflictGroups: string[] }>
}

function resolveSemanticComboItems(
  source: ExpressionSource,
  semantic: CubismExpressionSemanticItem[] | undefined
): CubismExpressionComboItem[] {
  if (!Array.isArray(semantic) || semantic.length === 0) {
    return []
  }

  const resolved: CubismExpressionComboItem[] = []
  for (const item of semantic) {
    const tag = typeof item?.tag === 'string' ? item.tag.trim() : ''
    if (!tag) {
      continue
    }

    const presetMatches = source.presets[tag.toLowerCase()] ?? []
    const executableMatches = presetMatches
      .map(item => source.resolveName(item))
      .filter((item): item is string => Boolean(item))
    const presetId =
      executableMatches.length > 0
        ? executableMatches[Math.floor(Math.random() * executableMatches.length)]
        : null
    if (!presetId) {
      console.warn(`[CubismModel] 语义表情未命中可执行表情: tag=${tag}`, {
        presetMatches,
        executableMatches
      })
      continue
    }

    const requestedWeight = normalizeExpressionWeight(item.weight, 1)
    const effectiveWeight = normalizeSemanticExpressionWeight(item.weight, 1)
    console.log(`[CubismModel] 语义表情命中: tag=${tag}, expression=${presetId}`, {
      candidates: executableMatches,
      requestedWeight,
      effectiveWeight
    })

    resolved.push({
      id: presetId,
      weight: effectiveWeight
    })
  }

  return resolved
}

export function resolveExpressionMembers(
  source: ExpressionSource,
  request: CubismExpressionRequest
): ResolvedExpressionMember[] {
  const rawItems: Array<{ id: string; weight: number; order: number }> = []

  if (Array.isArray(request.combo) && request.combo.length > 0) {
    request.combo.forEach((item, index) => {
      const id = typeof item?.id === 'string' ? item.id.trim() : ''
      if (!id) {
        return
      }
      rawItems.push({
        id,
        weight: normalizeExpressionWeight(item.weight, 1),
        order: index
      })
    })
  } else {
    const expressionName = source.resolveName(request.id)
    if (expressionName) {
      rawItems.push({
        id: expressionName,
        weight: 1,
        order: 0
      })
    } else {
      resolveSemanticComboItems(source, request.semantic).forEach((item, index) => {
        rawItems.push({
          id: item.id,
          weight: normalizeExpressionWeight(item.weight, 1),
          order: index
        })
      })
    }
  }

  const deduped = new Map<string, ResolvedExpressionMember>()
  for (const item of rawItems) {
    const expressionName = source.resolveName(item.id)
    if (!expressionName) {
      continue
    }

    const expressionFile = source.files.find(entry => entry.name === expressionName)
    if (!expressionFile?.parsed) {
      continue
    }

    const catalogEntry = source.catalog.get(expressionName)
    deduped.set(expressionName, {
      id: expressionName,
      weight: item.weight,
      order: item.order,
      parsed: expressionFile.parsed,
      conflictGroups: [...(catalogEntry?.conflictGroups ?? [])]
    })
  }

  const candidates = [...deduped.values()].sort((left, right) => left.order - right.order)
  if (candidates.length === 0) {
    return []
  }

  const winners = new Map<string, ResolvedExpressionMember>()
  for (const candidate of candidates) {
    for (const group of candidate.conflictGroups) {
      const current = winners.get(group)
      if (
        !current ||
        candidate.weight > current.weight ||
        (candidate.weight === current.weight && candidate.order >= current.order)
      ) {
        winners.set(group, candidate)
      }
    }
  }

  return candidates.filter(candidate =>
    candidate.conflictGroups.every(group => winners.get(group)?.id === candidate.id)
  )
}
