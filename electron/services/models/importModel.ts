import fs from 'fs'
import path from 'path'
import { pathToFileURL } from 'url'
import { formatCubismAssetIssues, validateCubismModelAssets } from '../../utils/cubismAssetManifest'
import { t } from '../../../src/i18n/mainProcess'
import { createScopedLogger } from '../../utils/logger'
import { prepareLpkImport } from './lpk'
import {
  copyDirectory,
  findModelJsonFiles,
  findCubism2ModelJsonFiles,
  normalizeModelName,
  pickBestModelFile,
  removeDirectoryWithRetry,
  toPosixPath
} from './files'
const logger = createScopedLogger('ipc.model')

export async function importModel(
  sourceDir: string,
  modelName: string,
  modelsDir: string,
  useFileUrls: boolean
) {
  const timer = logger.timer('import', { sourceDir, modelName })
  let lpkTempDir = ''
  try {
    const preparedLpk = await prepareLpkImport(sourceDir, modelName)
    if (preparedLpk) {
      sourceDir = preparedLpk.sourceDir
      modelName = preparedLpk.modelName
      lpkTempDir = preparedLpk.tempDir
    }

    const normalizedModelName = normalizeModelName(modelName)
    if (!normalizedModelName.success) {
      timer.done({ success: false, reason: 'invalid_model_name', error: normalizedModelName.error })
      return { success: false, error: normalizedModelName.error }
    }

    const sourceType = lpkTempDir ? 'lpk' : 'folder'

    if (!fs.existsSync(sourceDir) || !fs.statSync(sourceDir).isDirectory()) {
      timer.done({ success: false, reason: 'invalid_source_dir' })
      return { success: false, error: t('error.selectValidModelFolder') }
    }

    // 自动识别模型文件（仅支持 .model3.json）
    const modelFiles = findModelJsonFiles(sourceDir)
    if (modelFiles.length === 0) {
      const cubism2Files = findCubism2ModelJsonFiles(sourceDir)
      if (cubism2Files.length > 0) {
        timer.done({
          success: false,
          reason: 'cubism2_model_detected',
          cubism2ModelCount: cubism2Files.length
        })
        return { success: false, error: t('error.cubism2ModelUnsupported') }
      }
      timer.done({ success: false, reason: 'model3_not_found' })
      return { success: false, error: t('error.model3NotFound') }
    }
    const chosenModelFile = pickBestModelFile(sourceDir, modelFiles)
    logger.debug('import.model_file_selected', {
      sourceDir,
      modelFileCount: modelFiles.length,
      chosenModelFile,
      sourceType
    })
    const validationResult = validateCubismModelAssets(chosenModelFile)
    if (validationResult.fatalError) throw new Error(validationResult.fatalError)
    const requiredIssues = validationResult.issues.filter(issue => issue.severity === 'required')
    const optionalIssues = validationResult.issues.filter(issue => issue.severity === 'optional')

    if (requiredIssues.length > 0) {
      timer.done({
        success: false,
        reason: 'required_assets_missing',
        chosenModelFile,
        requiredIssues: formatCubismAssetIssues(requiredIssues),
        optionalIssueCount: optionalIssues.length
      })
      return {
        success: false,
        error: `${t('error.modelResourceIncomplete')}：${formatCubismAssetIssues(requiredIssues).join(', ')}`
      }
    }

    const targetDir = path.join(modelsDir, normalizedModelName.value)
    const relative = path.relative(sourceDir, targetDir)
    if (
      relative &&
      !path.isAbsolute(relative) &&
      relative !== '..' &&
      !relative.startsWith('..' + path.sep)
    ) {
      throw new Error('模型库位于所选目录中，请直接选择模型文件夹')
    }
    if (relative) {
      await fs.promises.mkdir(targetDir, { recursive: true })
      logger.info('import.copy.start', { sourceDir, targetDir })
      await copyDirectory(sourceDir, targetDir)
      logger.info('import.copy.success', { sourceDir, targetDir })
    }

    const relChosen = toPosixPath(path.relative(sourceDir, chosenModelFile))
    const modelPath = useFileUrls
      ? pathToFileURL(path.join(targetDir, relChosen)).toString()
      : `/models/${normalizedModelName.value}/${relChosen}`
    const response = {
      success: true,
      modelPath,
      chosenFile: relChosen,
      modelFiles: modelFiles.map(f => toPosixPath(path.relative(sourceDir, f))),
      warnings: [...formatCubismAssetIssues(optionalIssues), ...validationResult.discoveryWarnings],
      manifest: validationResult.manifest,
      sourceType
    }
    timer.done({
      success: true,
      modelName: normalizedModelName.value,
      sourceDir,
      targetDir,
      chosenFile: relChosen,
      modelFileCount: modelFiles.length,
      optionalIssueCount: optionalIssues.length,
      discoveryWarningCount: validationResult.discoveryWarnings.length,
      sourceType
    })
    return response
  } catch (error: any) {
    console.error('[IPC] 导入模型失败:', error)
    timer.fail(error)
    return { success: false, error: error.message }
  } finally {
    if (lpkTempDir) {
      await removeDirectoryWithRetry(lpkTempDir).catch(error => {
        console.warn('[IPC] 清理 LPK 临时目录失败:', error)
      })
    }
  }
}
