import fs from 'fs'
import path from 'path'
import { t } from '../../../src/i18n/mainProcess'
export function toPosixPath(p: string): string {
  return p.replace(/\\/g, '/')
}

export function findModelFiles(rootDir: string, predicate: (name: string) => boolean): string[] {
  const results: string[] = []

  function walk(currentDir: string) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true })
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name)
      if (entry.isDirectory()) {
        walk(fullPath)
        continue
      }
      if (!entry.isFile()) continue

      if (predicate(entry.name.toLowerCase())) {
        results.push(fullPath)
      }
    }
  }

  walk(rootDir)
  return results
}

export function findModelJsonFiles(rootDir: string): string[] {
  return findModelFiles(rootDir, lower => lower.endsWith('.model3.json'))
}

export function findCubism2ModelJsonFiles(rootDir: string): string[] {
  return findModelFiles(
    rootDir,
    lower => lower.endsWith('.model.json') && !lower.endsWith('.model3.json')
  )
}

export function normalizeModelName(
  rawName: unknown
): { success: true; value: string } | { success: false; error: string } {
  if (typeof rawName !== 'string' || !rawName.trim()) {
    return { success: false, error: t('error.modelNameEmpty') }
  }

  const trimmed = rawName.trim()
  const normalized = path.basename(trimmed)
  if (normalized !== trimmed || normalized === '.' || normalized === '..') {
    return { success: false, error: t('error.modelNameIllegal') }
  }

  return { success: true, value: normalized }
}

export async function removeDirectoryWithRetry(targetDir: string): Promise<void> {
  const maxAttempts = 6

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await fs.promises.rm(targetDir, {
        recursive: true,
        force: true,
        maxRetries: 8,
        retryDelay: 120
      })

      if (!fs.existsSync(targetDir)) {
        return
      }

      const remainingEntries = await fs.promises.readdir(targetDir)
      if (remainingEntries.length === 0) {
        await fs.promises.rmdir(targetDir).catch(() => {})
        return
      }

      const error = new Error(`目录仍包含未删除条目: ${remainingEntries.slice(0, 5).join(', ')}`)
      ;(error as NodeJS.ErrnoException).code = 'ENOTEMPTY'
      throw error
    } catch (error) {
      if (!isRetryableDeleteError(error) || attempt === maxAttempts) {
        throw error
      }

      await delay(attempt * 180)
    }
  }
}

export function pickBestModelFile(rootDir: string, absoluteFiles: string[]): string {
  const rootName = path.basename(rootDir).toLowerCase()

  function score(filePath: string): number {
    const rel = path.relative(rootDir, filePath)
    const depth = rel.split(path.sep).length - 1
    const base = path.basename(filePath).toLowerCase()
    const name = base.replace(/\.model3\.json$/i, '')

    let s = 0
    s += 200
    s += Math.max(0, 30 - depth * 10) // 越靠近根目录越优先

    if (name === rootName) s += 60
    else if (name.includes(rootName)) s += 30

    // 略微偏好更短的相对路径（更像主文件）
    s += Math.max(0, 20 - rel.length / 10)

    return s
  }

  const sorted = [...absoluteFiles].sort((a, b) => {
    const diff = score(b) - score(a)
    if (diff !== 0) return diff
    return path.relative(rootDir, a).localeCompare(path.relative(rootDir, b))
  })

  return sorted[0]
}
export async function copyDirectory(source: string, target: string): Promise<void> {
  const entries = await fs.promises.readdir(source, { withFileTypes: true })

  for (const entry of entries) {
    const sourcePath = path.join(source, entry.name)
    const targetPath = path.join(target, entry.name)

    if (entry.isDirectory()) {
      await fs.promises.mkdir(targetPath, { recursive: true })
      await copyDirectory(sourcePath, targetPath)
    } else {
      await fs.promises.copyFile(sourcePath, targetPath)
    }
  }
}

function delay(ms: number): Promise<void> {
  return new Promise(resolve => {
    setTimeout(resolve, ms)
  })
}

function isRetryableDeleteError(error: unknown): boolean {
  const code =
    typeof (error as { code?: unknown })?.code === 'string' ? (error as { code: string }).code : ''
  return code === 'ENOTEMPTY' || code === 'EPERM' || code === 'EBUSY' || code === 'EACCES'
}
