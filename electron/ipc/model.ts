import { isRendererDevMode } from '../windows/rendererEntry'
import { ipcMain, dialog, app } from 'electron'
import { getMainWindow } from '../windows/mainWindow'
import fs from 'fs'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import { formatCubismAssetIssues, validateCubismModelAssets } from '../utils/cubismAssetManifest'
import { createCubismModelLoadDescriptor } from '../utils/cubismModelDiscovery'
import { buildCatalogForAbsoluteModel, ensureModelAliasConfig } from '../utils/modelCatalog'
import { getAppDataPath } from '../utils/appPaths'
import { createScopedLogger } from '../utils/logger'
import { t } from '../../src/i18n/mainProcess'
import { LIVE2D_EXPRESSION_TYPES } from '../../src/shared/live2dExpressionTypes'
import {
  pickBestModelFile,
  findModelJsonFiles,
  normalizeModelName,
  removeDirectoryWithRetry,
  toPosixPath
} from '../services/models/files'
import {
  readExpressionProfile,
  normalizeProfileSemanticPresets,
  buildPresetAliasTags,
  resolveExpressionProfilePath,
  type ExpressionProfilePayload
} from '../services/models/expressionProfile'
import { importModel } from '../services/models/importModel'
const logger = createScopedLogger('ipc.model')
/**
 * 获取模型存储目录
 */
function getModelsDir(): string {
  const isDev = !app.isPackaged
  if (isDev) {
    return path.join(process.cwd(), 'public', 'models')
  }
  return path.join(getAppDataPath(), 'models')
}

export function resolveModelAbsolutePath(modelPath: string): string {
  const normalized = String(modelPath || '').trim()
  if (!normalized) {
    throw new Error(t('error.modelPathEmpty'))
  }

  if (normalized.startsWith('file://')) {
    return fileURLToPath(normalized)
  }

  if (normalized.startsWith('/models/')) {
    const relativePath = normalized.slice('/models/'.length).replace(/\//g, path.sep)
    return path.join(getModelsDir(), relativePath)
  }

  throw new Error(t('error.unsupportedModelPathFormat', { path: normalized }))
}

/**
 * 选择模型文件夹
 */
ipcMain.handle('model:selectFolder', async () => {
  const timer = logger.timer('select_folder')
  try {
    const mainWindow = getMainWindow()
    const sourceChoiceOptions = {
      type: 'question' as const,
      title: '导入 Live2D 模型',
      message: '选择导入来源',
      detail: '支持标准 .model3.json 模型文件夹，也支持 Live2DViewerEX .lpk 包。',
      buttons: ['模型文件夹', 'LPK 文件', '取消'],
      defaultId: 0,
      cancelId: 2
    }

    const sourceChoice = mainWindow
      ? await dialog.showMessageBox(mainWindow, sourceChoiceOptions)
      : await dialog.showMessageBox(sourceChoiceOptions)

    if (sourceChoice.response === 2) {
      timer.done({ canceled: true })
      return { success: false, canceled: true }
    }

    const isLpk = sourceChoice.response === 1
    const dialogOptions = isLpk
      ? {
          title: '选择 Live2DViewerEX LPK 文件',
          properties: ['openFile'] as Array<'openFile'>,
          filters: [
            { name: 'Live2DViewerEX Package', extensions: ['lpk'] },
            { name: 'All Files', extensions: ['*'] }
          ]
        }
      : {
          title: '选择 Live2D 模型文件夹',
          properties: ['openDirectory'] as Array<'openDirectory'>
        }

    const result = mainWindow
      ? await dialog.showOpenDialog(mainWindow, dialogOptions)
      : await dialog.showOpenDialog(dialogOptions)

    if (result.canceled || result.filePaths.length === 0) {
      timer.done({ canceled: true })
      return { success: false, canceled: true }
    }

    const folderPath = result.filePaths[0]
    timer.done({ canceled: false, folderPath, sourceType: isLpk ? 'lpk' : 'folder' })
    return { success: true, folderPath, sourceType: isLpk ? 'lpk' : 'folder' }
  } catch (error: any) {
    console.error('[IPC] 选择模型来源失败:', error)
    timer.fail(error)
    return { success: false, error: error.message }
  }
})

/**
 * 导入模型
 */
ipcMain.handle('model:import', (_event, sourceDir: string, modelName: string) =>
  importModel(sourceDir, modelName, getModelsDir(), !isRendererDevMode())
)
/**
 * 获取已导入的模型列表
 */
ipcMain.handle('model:getList', async () => {
  const timer = logger.timer('get_list')
  try {
    const modelsDir = getModelsDir()
    if (!fs.existsSync(modelsDir)) {
      timer.done({ modelsDir, count: 0, exists: false })
      return { success: true, models: [] }
    }

    const models: Array<{ name: string; path: string }> = []
    const dirs = fs.readdirSync(modelsDir, { withFileTypes: true })

    for (const dir of dirs) {
      if (dir.isDirectory()) {
        const modelDir = path.join(modelsDir, dir.name)
        const files = findModelJsonFiles(modelDir)
        const modelFile = files.length > 0 ? pickBestModelFile(modelDir, files) : null

        if (modelFile) {
          const rel = toPosixPath(path.relative(modelDir, modelFile))
          models.push({
            name: dir.name,
            path: !isRendererDevMode()
              ? pathToFileURL(modelFile).toString()
              : `/models/${dir.name}/${rel}`
          })
        }
      }
    }

    timer.done({ modelsDir, count: models.length })
    return { success: true, models }
  } catch (error: any) {
    console.error('[IPC] 获取模型列表失败:', error)
    timer.fail(error)
    return { success: false, error: error.message }
  }
})

/**
 * 删除模型
 */
ipcMain.handle('model:delete', async (_event, modelName: string) => {
  const timer = logger.timer('delete', { modelName })
  try {
    const normalizedModelName = normalizeModelName(modelName)
    if (!normalizedModelName.success) {
      timer.done({ success: false, reason: 'invalid_model_name', error: normalizedModelName.error })
      return { success: false, error: normalizedModelName.error }
    }

    const modelDir = path.join(getModelsDir(), normalizedModelName.value)
    if (fs.existsSync(modelDir)) {
      logger.info('delete.directory.start', { modelDir })
      await removeDirectoryWithRetry(modelDir)
      logger.info('delete.directory.success', { modelDir })
    }
    timer.done({ success: true, modelName: normalizedModelName.value, modelDir })
    return { success: true }
  } catch (error: any) {
    console.error('[IPC] 删除模型失败:', error)
    timer.fail(error)
    const code = typeof error?.code === 'string' ? `[${error.code}] ` : ''
    return { success: false, error: `${code}${error?.message || String(error)}` }
  }
})

/**
 * 解析模型加载描述
 */
ipcMain.handle('model:prepareLoad', async (_event, modelPath: string) => {
  const timer = logger.timer('prepare_load', { modelPath })
  try {
    const modelAbsolutePath = resolveModelAbsolutePath(modelPath)
    const validationResult = validateCubismModelAssets(modelAbsolutePath)
    if (validationResult.fatalError) {
      throw new Error(validationResult.fatalError)
    }

    const requiredIssues = validationResult.issues.filter(issue => issue.severity === 'required')
    if (requiredIssues.length > 0) {
      throw new Error(
        `${t('error.modelResourceIncomplete')}：${formatCubismAssetIssues(requiredIssues).join(', ')}`
      )
    }

    const descriptor = createCubismModelLoadDescriptor(modelPath, modelAbsolutePath)
    descriptor.warnings = [
      ...formatCubismAssetIssues(
        validationResult.issues.filter(issue => issue.severity === 'optional')
      ),
      ...descriptor.warnings
    ]
    descriptor.manifest = validationResult.manifest
    timer.done({
      modelPath,
      discoveryMode: descriptor.compatibilityManifest.discovery.mode,
      sourceCount: descriptor.compatibilityManifest.discovery.sources.length,
      warningCount: descriptor.warnings.length
    })
    return {
      success: true,
      descriptor
    }
  } catch (error: any) {
    timer.fail(error)
    return { success: false, error: error.message }
  }
})

/**
 * 读取当前模型的固定表情类型分配。
 */
ipcMain.handle('model:getExpressionTypes', async (_event, modelPath: string) => {
  const timer = logger.timer('get_expression_types', { modelPath })
  try {
    const modelAbsolutePath = resolveModelAbsolutePath(modelPath)
    const descriptor = createCubismModelLoadDescriptor(modelPath, modelAbsolutePath)
    const expressions = descriptor.compatibilityManifest.expressions.map(entry => ({
      id: entry.id,
      file: entry.file,
      aliases: entry.aliases,
      source: entry.source
    }))
    const validExpressionIds = new Set(expressions.map(entry => entry.id))
    const profilePath = resolveExpressionProfilePath(modelAbsolutePath)
    const profile = await readExpressionProfile(profilePath)
    const presets = normalizeProfileSemanticPresets(profile.semanticPresets, validExpressionIds)

    timer.done({
      modelPath,
      expressionCount: expressions.length,
      assignedTypeCount: LIVE2D_EXPRESSION_TYPES.filter(type => presets[type].length > 0).length,
      profilePath
    })
    return {
      success: true,
      modelPath,
      profilePath,
      expressions,
      presets
    }
  } catch (error: any) {
    console.error('[IPC] 读取模型表情类型失败:', error)
    timer.fail(error)
    return { success: false, error: error.message }
  }
})

/**
 * 保存当前模型的固定表情类型分配。
 */
ipcMain.handle(
  'model:saveExpressionTypes',
  async (_event, modelPath: string, rawPresets: unknown) => {
    const timer = logger.timer('save_expression_types', { modelPath })
    try {
      const modelAbsolutePath = resolveModelAbsolutePath(modelPath)
      const descriptor = createCubismModelLoadDescriptor(modelPath, modelAbsolutePath)
      const validExpressionIds = new Set(
        descriptor.compatibilityManifest.expressions.map(entry => entry.id)
      )
      const presets = normalizeProfileSemanticPresets(rawPresets, validExpressionIds)
      const profilePath = resolveExpressionProfilePath(modelAbsolutePath)
      const profile = await readExpressionProfile(profilePath)
      const nextProfile: ExpressionProfilePayload = {
        ...profile,
        version: typeof profile.version === 'number' ? Math.max(profile.version, 2) : 2,
        semanticPresets: presets,
        tags: {
          ...(profile.tags && typeof profile.tags === 'object' && !Array.isArray(profile.tags)
            ? (profile.tags as Record<string, unknown>)
            : {}),
          ...buildPresetAliasTags(presets)
        }
      }

      await fs.promises.writeFile(profilePath, `${JSON.stringify(nextProfile, null, 2)}\n`, 'utf8')

      timer.done({
        modelPath,
        profilePath,
        assignedTypeCount: LIVE2D_EXPRESSION_TYPES.filter(type => presets[type].length > 0).length
      })
      return {
        success: true,
        profilePath
      }
    } catch (error: any) {
      console.error('[IPC] 保存模型表情类型失败:', error)
      timer.fail(error)
      return { success: false, error: error.message }
    }
  }
)

/**
 * 设置页用：从磁盘 manifest 生成动作/表情目录（不依赖主窗口 canvas）
 */
ipcMain.handle('model:getCatalog', async (_event, modelPath: string) => {
  const timer = logger.timer('get_catalog', { modelPath })
  try {
    const modelAbsolutePath = resolveModelAbsolutePath(modelPath)
    const catalog = buildCatalogForAbsoluteModel(modelPath, modelAbsolutePath)
    const motionGroups: Record<string, number> = {}
    for (const motion of catalog.motions) {
      motionGroups[motion.group] = (motionGroups[motion.group] ?? 0) + 1
    }
    timer.done({
      motionCount: catalog.motions.length,
      expressionCount: catalog.expressions.length,
      motionGroups
    })
    return { success: true, catalog }
  } catch (error: any) {
    timer.fail(error)
    return { success: false, error: error.message }
  }
})

/**
 * 加载模型后若无别名配置则自动生成并保存
 */
ipcMain.handle(
  'modelConfig:ensure',
  async (_event, payload: { modelPath: string; motionDurations?: Record<string, number> }) => {
    const modelPath = payload?.modelPath
    if (!modelPath) {
      return { success: false, error: 'modelPath is required' }
    }
    try {
      const modelAbsolutePath = resolveModelAbsolutePath(modelPath)
      const result = await ensureModelAliasConfig(
        modelPath,
        modelAbsolutePath,
        payload.motionDurations
      )
      return { success: true, config: result.config, created: result.created }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }
)

/**
 * 加载模型到主窗口
 */
ipcMain.handle('model:load', async (_event, modelPath: string) => {
  const timer = logger.timer('load', { modelPath })
  try {
    const mainWindow = getMainWindow()
    if (mainWindow) {
      mainWindow.webContents.send('model:load', modelPath)
    }
    timer.done({ dispatched: Boolean(mainWindow), windowId: mainWindow?.id })
    return { success: true }
  } catch (error: any) {
    console.error('[IPC] 加载模型失败:', error)
    timer.fail(error)
    return { success: false, error: error.message }
  }
})
