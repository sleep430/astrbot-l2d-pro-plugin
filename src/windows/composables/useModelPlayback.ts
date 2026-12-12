import type { PipelineRequest, PipelineResult } from '@/shared/modelPipeline'
import { useI18n } from 'vue-i18n'
import { onBeforeUnmount, type Ref } from 'vue'
import type Live2DCanvas from '@/components/Live2D/Canvas.vue'
import type { PerformElement } from '@/types/protocol'
import { IdleManager } from '@electron/services/idleManager'
import {
  createClickController,
  normalizeLive2DClickSettings,
  loadLive2DClickSettings,
  expressionForClick,
  type Live2DModelClickPayload,
  type Live2DClickSettings
} from '@/shared/modelClick'

export function useModelPlayback(
  live2dCanvasRef: Ref<InstanceType<typeof Live2DCanvas> | null>,
  hasPending: () => boolean
) {
  const clicks = createClickController()
  let idleManager: IdleManager | null = null

  const expressionResetTimers = new Set<ReturnType<typeof setTimeout>>()
  function clearExpressionResetTimers() {
    for (const timer of expressionResetTimers) {
      clearTimeout(timer)
    }
    expressionResetTimers.clear()
  }

  function scheduleExpressionReset(element: PerformElement, holdMs: number) {
    const timer = setTimeout(() => {
      expressionResetTimers.delete(timer)
      if (element.resetPolicy === 'fadeOut') {
        live2dCanvasRef.value?.resetExpression(300)
      } else if (element.resetPolicy === 'default') {
        live2dCanvasRef.value?.setExpression({ id: 'default', fade: 300 })
      }
    }, holdMs)
    expressionResetTimers.add(timer)
  }

  function startIdleManagerFromConfig(motionIds: string[]) {
    if (motionIds.length === 0) {
      return
    }
    idleManager = new IdleManager()
    idleManager.setIdleMotions(motionIds)
    idleManager.start((group, index, priority, loop) => {
      live2dCanvasRef.value?.playMotion(group, index, priority, loop)
    })
    console.log('[主窗口] 待机管理器已启动，idle 动作数量:', motionIds.length)
  }

  function restoreIdleIfNeeded() {
    if (hasPending()) {
      return
    }
    if (idleManager && !idleManager.isRunning()) {
      idleManager.start((group, index, priority, loop) => {
        live2dCanvasRef.value?.playMotion(group, index, priority, loop)
      })
      console.log('[主窗口] 待机管理器已恢复')
    }
  }

  function stopIdleForPerformance() {
    if (!idleManager?.isRunning()) {
      return
    }
    idleManager.stop(() => {
      live2dCanvasRef.value?.stopBodyMotions()
    })
    console.log('[主窗口] 待机管理器已停止')
  }

  const { t } = useI18n()
  let resumeTimer: ReturnType<typeof setTimeout> | undefined

  function execute(action: {
    motion?: { group: string; index: number; priority: number } | null
    expression?: ReturnType<typeof expressionForClick> | null
  }): PipelineResult {
    const canvas = live2dCanvasRef.value
    if (!canvas) return { success: false, error: t('settings.model.current.notLoaded') }
    const output: string[] = []
    const errors: string[] = []
    if (action.motion) {
      const { group, index, priority } = action.motion
      const name = group + '[' + index + ']'
      stopIdleForPerformance()
      if (canvas.playMotion(group, index, priority, false)) output.push(name)
      else errors.push(t('click.invalidMotion', { name }))
      clearTimeout(resumeTimer)
      const duration =
        canvas.getMotionDurationMap()[group + '_' + String(index).padStart(2, '0')] ?? 3000
      resumeTimer = setTimeout(restoreIdleIfNeeded, duration)
    }
    if (action.expression) {
      const { id, returnExpression } = action.expression
      if (returnExpression && !canvas.getModelInfo().expressions.includes(returnExpression)) {
        errors.push(t('click.invalidExpression', { name: returnExpression }))
        delete action.expression.returnExpression
      }
      if (canvas.setExpression(action.expression)) output.push(id)
      else errors.push(t('click.invalidExpression', { name: id }))
    }
    if (!output.length && !errors.length) errors.push(t('click.empty'))
    return { success: !errors.length, output, error: errors.join(' · ') }
  }

  function playClick(
    payload: Live2DModelClickPayload,
    settings: Live2DClickSettings,
    preview = false
  ) {
    const canvas = live2dCanvasRef.value
    if (!canvas || !settings.enabled) return
    const info = canvas.getModelInfo()
    const controller = preview ? createClickController() : clicks
    const action = controller.trigger(
      settings,
      payload,
      canvas.getModelOverlayBounds(),
      () => {
        const group = Object.keys(info.motionGroups).find(
          group => info.motionGroups[group].length > 0
        )
        return {
          motion: group ? { group, index: info.motionGroups[group][0].index } : undefined,
          expression: info.expressions[0]
        }
      },
      info
    )
    if (!action) return
    return { ...execute(action), label: action.area || t('click.' + action.zone) }
  }

  function pipeline(request: PipelineRequest): PipelineResult {
    const canvas = live2dCanvasRef.value
    const info = canvas?.getModelInfo()
    if (!canvas || !info?.name)
      return { success: false, error: t('settings.model.current.notLoaded') }
    if (request.kind === 'inspect') return { success: true, info }
    if (request.kind === 'area' || request.kind === 'zone') {
      const area =
        request.kind === 'area' ? info.hitAreas?.find(a => a.id === request.id) : undefined
      if (request.kind === 'area' && !area) return { success: false, error: t('click.missingArea') }
      const settings = normalizeLive2DClickSettings(request.settings)
      settings.enabled = true
      settings.mode = area ? 'hitArea' : 'zones'
      const y = request.kind === 'zone' && request.zone === 'head' ? -1e8 : 1e8
      const result = playClick({ x: 0, y, hitArea: area }, settings, true)
      return result ?? { success: false, error: t('click.noBinding') }
    }
    if (request.kind === 'tracking') {
      canvas.focusAt(request.x * window.innerWidth, request.y * window.innerHeight)
      return { success: true, output: [t('click.tracking')] }
    }
    const motion =
      request.kind !== 'expression' && request.group
        ? { group: request.group, index: request.index, priority: 2 }
        : null
    const expression =
      request.kind !== 'motion' && request.id
        ? expressionForClick(request.id, loadLive2DClickSettings())
        : null
    return execute({ motion, expression })
  }

  function resetPlayback() {
    clearTimeout(resumeTimer)
    clearExpressionResetTimers()
    idleManager?.stop(() => {})
    idleManager = null
    clicks.reset()
  }
  onBeforeUnmount(resetPlayback)
  return {
    resetPlayback,
    playClick,
    pipeline,
    clearExpressionResetTimers,
    scheduleExpressionReset,
    startIdleManagerFromConfig,
    restoreIdleIfNeeded,
    stopIdleForPerformance
  }
}
