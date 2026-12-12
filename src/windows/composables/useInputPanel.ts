import { ref, nextTick, type Ref } from 'vue'
import type { MessageContent } from '@/types/protocol'
import { useConnectionStore } from '@/stores/connection'
import type { AdvancedSettings } from '@/utils/advancedSettings'
import type { FloatingOverlayStyle } from './useBubbleStack'
import { useI18n } from 'vue-i18n'

export type { FloatingOverlayStyle }

type ModelStatusType = 'success' | 'error' | 'info' | 'loading' | 'warning'

interface UseInputPanelOptions {
  connectionStore: ReturnType<typeof useConnectionStore>
  currentUserName: Ref<string>
  advancedSettings: Ref<AdvancedSettings>
  showModelStatus: (text: string, type: ModelStatusType, duration?: number) => void
  showBaseEventStatus: (text: string, type: ModelStatusType, duration?: number) => void
  updateUIPositions: () => void
  generateMessageId: (prefix?: string) => string
}

export function useInputPanel(options: UseInputPanelOptions) {
  const {
    connectionStore,
    currentUserName,
    advancedSettings,
    showModelStatus,
    showBaseEventStatus,
    updateUIPositions,
    generateMessageId
  } = options

  const { t } = useI18n()

  const sending = ref(false)
  const showInput = ref(false)
  const inputRef = ref<HTMLInputElement | null>(null)
  const inputStyle = ref<FloatingOverlayStyle>({ left: '0px', top: '0px' })
  const inputText = ref('')
  const selectedImage = ref<{ file: File; preview: string } | null>(null)

  function getImageInlineThresholdBytes(): number {
    return Math.max(64, advancedSettings.value.imageInlineThresholdKb || 256) * 1024
  }

  function getImageMaxSizeBytes(): number {
    return Math.max(1, advancedSettings.value.imageMaxSizeMb || 10) * 1024 * 1024
  }

  function fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  function applySelectedImage(file: File, preview: string) {
    selectedImage.value = { file, preview }

    if (!showInput.value) {
      openInput()
      return
    }

    nextTick(() => {
      inputRef.value?.focus()
    })
  }

  let selection = 0
  async function selectImage(file: File) {
    const request = ++selection
    if (file.size > getImageMaxSizeBytes()) {
      showModelStatus(
        t('main.input.imageTooLarge', { max: advancedSettings.value.imageMaxSizeMb }),
        'warning'
      )
      return
    }
    try {
      const preview = await fileToBase64(file)
      if (request === selection) applySelectedImage(file, preview)
    } catch (error) {
      if (request === selection)
        showModelStatus(t('main.input.sendingFailed', { message: String(error) }), 'error')
    }
  }

  function handleSelectImage() {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = () => {
      const file = input.files?.[0]
      if (file) void selectImage(file)
    }
    input.click()
  }

  function handlePasteEvent(event: ClipboardEvent) {
    for (const item of Array.from(event.clipboardData?.items ?? [])) {
      if (!item.type.startsWith('image/')) continue
      const file = item.getAsFile()
      if (!file) continue
      event.preventDefault()
      void selectImage(file)
      return
    }
  }
  function clearImage() {
    selection++
    selectedImage.value = null
  }

  function openInput() {
    showInput.value = true
    updateUIPositions()
    nextTick(() => {
      inputRef.value?.focus()
    })
  }

  function closeInputPanel() {
    showInput.value = false
    inputText.value = ''
    clearImage()
  }

  async function handleSendMessage() {
    if (sending.value) return
    const draft = inputText.value
    const image = selectedImage.value
    const rawTextToStore = draft.trim()
    if (!rawTextToStore && !selectedImage.value) return

    if (!connectionStore.isConnected) {
      showModelStatus(t('main.input.notConnected'), 'error')
      return
    }

    sending.value = true
    try {
      const content: MessageContent[] = []

      if (rawTextToStore) {
        content.push({ type: 'text', text: rawTextToStore })
      }

      if (image) {
        const file = image.file

        if (file.size < getImageInlineThresholdBytes()) {
          const base64 = image.preview
          content.push({ type: 'image', inline: base64 })
        } else {
          showBaseEventStatus(t('main.input.processingImage'), 'info')
          content.push({
            type: 'image',
            bytes: new Uint8Array(await file.arrayBuffer()),
            mime: file.type || 'image/png',
            name: file.name
          })
        }
      }

      const result = await connectionStore.sendMessage(content, {
        userId: connectionStore.userId || 'desktop-user',
        userName: currentUserName.value || t('main.defaultUserName'),
        sessionId: connectionStore.sessionId,
        messageType: 'friend'
      })

      if (result.success) {
        showBaseEventStatus(t('main.input.sent'), 'success')
        if (draft === inputText.value && image === selectedImage.value) closeInputPanel()

        try {
          await window.electron.history.saveMessage({
            messageId: generateMessageId(),
            sessionId: connectionStore.sessionId || 'default',
            userId: connectionStore.userId || 'desktop-user',
            userName: currentUserName.value || t('main.defaultUserName'),
            messageType: 'friend',
            direction: 'outgoing',
            content,
            rawText: rawTextToStore,
            timestamp: Date.now(),
            resourceContext: {
              resourceBaseUrl: connectionStore.resourceBaseUrl,
              resourcePath: connectionStore.resourcePath,
              resourceToken: connectionStore.resourceToken
            }
          })
        } catch (error) {
          console.error('[主窗口] 保存消息记录失败:', error)
        }
      } else {
        showModelStatus(t('main.input.sendingFailed', { message: result.error }), 'error')
      }
    } catch (error: any) {
      showModelStatus(t('main.input.sendingFailed', { message: error.message }), 'error')
    } finally {
      sending.value = false
    }
  }

  return {
    showInput,
    sending,
    inputRef,
    inputStyle,
    inputText,
    selectedImage,
    handleSelectImage,
    handlePasteEvent,
    clearImage,
    applySelectedImage,
    closeInputPanel,
    openInput,
    handleSendMessage,
    fileToBase64
  }
}
