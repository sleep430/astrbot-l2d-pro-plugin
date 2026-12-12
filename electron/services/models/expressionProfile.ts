import fs from 'fs'
import path from 'path'
import {
  LIVE2D_EXPRESSION_TYPES,
  createEmptyExpressionTypePresets,
  isLive2DExpressionType,
  type Live2DExpressionTypePresetMap
} from '../../../src/shared/live2dExpressionTypes'
const EXPRESSION_PROFILE_FILE_NAME = 'astrbot.live2d.profile.json'

export type ExpressionProfilePayload = {
  version?: unknown
  modelId?: unknown
  aliases?: unknown
  tags?: unknown
  semanticPresets?: unknown
}

export function resolveExpressionProfilePath(modelAbsolutePath: string): string {
  return path.join(path.dirname(modelAbsolutePath), EXPRESSION_PROFILE_FILE_NAME)
}

export async function readExpressionProfile(
  profilePath: string
): Promise<ExpressionProfilePayload> {
  try {
    const text = await fs.promises.readFile(profilePath, 'utf8')
    const payload = JSON.parse(text)
    return payload && typeof payload === 'object' && !Array.isArray(payload)
      ? (payload as ExpressionProfilePayload)
      : {}
  } catch (error: any) {
    if (error?.code === 'ENOENT') {
      return {}
    }
    throw error
  }
}

export function normalizeProfileSemanticPresets(
  value: unknown,
  validExpressionIds: Set<string>
): Live2DExpressionTypePresetMap {
  const presets = createEmptyExpressionTypePresets()
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return presets
  }

  for (const [key, rawItems] of Object.entries(value)) {
    const presetKey = key.trim().toLowerCase()
    if (!isLive2DExpressionType(presetKey)) {
      continue
    }

    presets[presetKey] = normalizeStringArray(rawItems).filter(item => validExpressionIds.has(item))
  }

  return presets
}

export function buildPresetAliasTags(
  presets: Live2DExpressionTypePresetMap
): Record<string, string[]> {
  const tags: Record<string, string[]> = {}

  for (const type of LIVE2D_EXPRESSION_TYPES) {
    for (const expressionId of presets[type]) {
      if (!tags[expressionId]) {
        tags[expressionId] = []
      }
      if (!tags[expressionId].includes(type)) {
        tags[expressionId].push(type)
      }
    }
  }

  return tags
}

function normalizeStringArray(value: unknown): string[] {
  const rawItems = Array.isArray(value) ? value : [value]
  const seen = new Set<string>()
  const result: string[] = []

  for (const item of rawItems) {
    if (typeof item !== 'string') {
      continue
    }

    const normalized = item.trim()
    if (!normalized) {
      continue
    }

    const key = normalized.toLowerCase()
    if (seen.has(key)) {
      continue
    }

    seen.add(key)
    result.push(normalized)
  }

  return result
}
