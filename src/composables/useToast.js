import { ref } from 'vue'

const visible = ref(false)
const message = ref('')
const actionLabel = ref('')
let actionCallback = null
let hideTimer = null

export function useToast() {
  const hideToast = () => {
    visible.value = false
    if (hideTimer) {
      clearTimeout(hideTimer)
      hideTimer = null
    }
  }

  const showToast = (text, options = {}) => {
    if (hideTimer) clearTimeout(hideTimer)

    message.value = text
    actionLabel.value = options.actionLabel || ''
    actionCallback = options.onAction || null
    visible.value = true

    const duration = options.duration || 4000
    hideTimer = setTimeout(() => {
      visible.value = false
    }, duration)
  }

  const triggerAction = () => {
    if (typeof actionCallback === 'function') {
      actionCallback()
    }
    hideToast()
  }

  return {
    visible,
    message,
    actionLabel,
    showToast,
    hideToast,
    triggerAction
  }
}
