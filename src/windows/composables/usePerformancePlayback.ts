import { resolvePerformMediaSource, splitPerformSequenceForBubble } from '@/utils/bubbleContent'
import { onBeforeUnmount, type Ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { PerformElement, PerformSequence } from '@/types/protocol'
import type { CubismExpressionRequest } from '@/utils/cubism'
import type Live2DCanvas from '@/components/Live2D/Canvas.vue'
import type MediaPlayer from '@/components/MediaPlayer.vue'
import type { AliasMapper } from '@electron/utils/aliasMapper'
import type { useBubbleStack } from './useBubbleStack'
import type { useModelPlayback } from './useModelPlayback'
import { useAudioWaiters } from './useAudioWaiters'
import { useConnectionStore } from '@/stores/connection'
import { PerformanceQueue } from '@/utils/PerformanceQueue'
import { summarizePerformPayloadForLog } from './performElementSummary'
import { recordPerformanceHistory } from './performanceHistoryRecorder'
import { parseMotionIdParts } from '@/shared/modelAliasMerge'
interface PlaybackOptions {
  live2dCanvasRef: Ref<InstanceType<typeof Live2DCanvas> | null>
  mediaPlayerRef: Ref<InstanceType<typeof MediaPlayer> | undefined>
  aliasMapper: AliasMapper
  bubbles: ReturnType<typeof useBubbleStack>
  playback: ReturnType<typeof useModelPlayback>
}
export function usePerformancePlayback({
  live2dCanvasRef,
  mediaPlayerRef,
  aliasMapper,
  bubbles,
  playback
}: PlaybackOptions) {
  const { t } = useI18n()
  const connectionStore = useConnectionStore()
  const {
    pushBubble,
    holdBubble,
    releaseBubble,
    clearAllBubbles,
    checkFollowUp,
    generateMessageId
  } = bubbles
  const {
    stopIdleForPerformance,
    restoreIdleIfNeeded,
    scheduleExpressionReset,
    clearExpressionResetTimers
  } = playback
  const { waitForNextAudioEnd, resolveNextAudioWaiter, releaseAllAudioWaiters } = useAudioWaiters()
  function resourceContext() {
    const { resourceBaseUrl, resourcePath, resourceToken } = connectionStore
    return { resourceBaseUrl, resourcePath, resourceToken }
  }
  // Create performance queue
  const performQueue = new PerformanceQueue()
  let latestBubbleEntryId: string | null = null

  // Register performance queue callbacks
  performQueue.onText((content, position, _duration) => {
    latestBubbleEntryId = pushBubble([{ type: 'text', text: content }], position, false)
  })

  performQueue.onMotion((element: PerformElement) => {
    // v2.0: 支持 name 字段（别名）
    if (element.name) {
      const motionId = aliasMapper.getMotionId(element.name)
      if (!motionId) {
        console.warn('[主窗口] 未知动作别名:', element.name)
        return
      }

      const { group, index } = parseMotionIdParts(motionId)

      live2dCanvasRef.value?.playMotion(group, index, element.priority ?? 2)
      return
    }

    // v1.0: 使用 group/index
    if (element.group) {
      live2dCanvasRef.value?.playMotion(element.group, element.index ?? 0, element.priority ?? 2)
    }
  })

  performQueue.onExpression((element: PerformElement) => {
    // v2.0: 支持 name 字段 + holdMs + resetPolicy
    if (element.name) {
      const exprId = aliasMapper.getExpressionId(element.name) || element.name

      live2dCanvasRef.value?.setExpression({
        id: exprId,
        fade: element.fade,
        holdMs: element.holdMs,
        resetPolicy: (element.resetPolicy as CubismExpressionRequest['resetPolicy']) || 'previous'
      })

      if (element.holdMs && element.resetPolicy !== 'hold') {
        scheduleExpressionReset(element, element.holdMs)
      }
      return
    }

    // v1.0: 使用 id
    const expressionRequest: CubismExpressionRequest = {
      id: element.id,
      combo: element.combo,
      semantic: element.semantic,
      fade: element.fade,
      holdMs: element.holdMs,
      resetPolicy: (element.resetPolicy as CubismExpressionRequest['resetPolicy']) || 'previous',
      motionType: element.motionType
    }
    live2dCanvasRef.value?.setExpression(expressionRequest)
  })

  performQueue.onAudio((source, volume) => {
    const mediaPlayer = mediaPlayerRef.value
    if (!mediaPlayer) return

    const audioBubbleEntryId = latestBubbleEntryId
    if (audioBubbleEntryId) {
      holdBubble(audioBubbleEntryId)
    }

    const audioEndPromise = waitForNextAudioEnd()
    void mediaPlayer.playAudio(source, volume)
    return audioEndPromise.finally(() => {
      if (audioBubbleEntryId) {
        releaseBubble(audioBubbleEntryId)
      }
    })
  })

  performQueue.onImage((url, _duration) => {
    const resolvedSrc =
      url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')
        ? url
        : resolvePerformMediaSource({ rid: url }, resourceContext())

    if (!resolvedSrc) {
      return
    }

    latestBubbleEntryId = pushBubble(
      [{ type: 'image', src: resolvedSrc, alt: t('main.imageAlt') }],
      'center',
      false
    )
  })

  performQueue.onVideo(url => {
    mediaPlayerRef.value?.playVideo(url)
  })

  performQueue.onIdle(() => {
    restoreIdleIfNeeded()
  })

  function interruptPerformance() {
    performQueue.interrupt()
    clearExpressionResetTimers()
    latestBubbleEntryId = null

    clearAllBubbles()

    mediaPlayerRef.value?.stopAudio()
    mediaPlayerRef.value?.hideImage()
    mediaPlayerRef.value?.hideVideo()

    releaseAllAudioWaiters()
  }

  function subscribe(mainWindowDisposers: Unsubscribe[]) {
    mainWindowDisposers.push(
      window.electron.bridge.onPerformShow((payload: PerformSequence) => {
        console.log('收到表演指令:', summarizePerformPayloadForLog(payload))

        // 停止待机
        stopIdleForPerformance()

        const { isFollowUp } = checkFollowUp()

        // interrupt=true 且不是追加时才中断旧表演
        const shouldInterrupt = payload.interrupt !== false && !isFollowUp

        if (shouldInterrupt) {
          interruptPerformance()
        }

        // 使用表演队列执行
        if (payload.sequence) {
          const { bubbleItems, position, remainingSequence } = splitPerformSequenceForBubble(
            payload.sequence,
            resourceContext()
          )

          if (bubbleItems.length > 0) {
            latestBubbleEntryId = pushBubble(bubbleItems, position, shouldInterrupt)
          }

          if (remainingSequence.length > 0) {
            performQueue.enqueue({
              sequence: remainingSequence as PerformElement[],
              interruptible: payload.interruptible !== false
            })
          } else {
            restoreIdleIfNeeded()
          }

          // 保存表演记录和更新统计
          try {
            recordPerformanceHistory({
              sequence: payload.sequence,
              sessionId: connectionStore.sessionId || 'default',
              performanceId: generateMessageId('perf'),
              serverUserName: t('main.serverUser'),
              fallbackRawText: t('main.performSequence'),
              saveFailedMessage: t('error.saveOfflineHistoryFailed'),
              resourceContext: resourceContext()
            })
          } catch (error) {
            console.error('[主窗口] 处理表演记录失败:', error)
          }
        }
      })
    )

    mainWindowDisposers.push(
      window.electron.bridge.onPerformInterrupt(() => {
        console.log('收到中断指令')
        interruptPerformance()
      })
    )
  }
  onBeforeUnmount(interruptPerformance)
  return { subscribe, resolveNextAudioWaiter, hasPending: () => performQueue.hasPendingSequences() }
}
