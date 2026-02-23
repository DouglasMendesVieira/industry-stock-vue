import { reactive } from 'vue'

const state = reactive({
  toast: null
})

export function useToastStore() {
  const showToast = (message, type = 'success') => {
    state.toast = { message, type }
    
    setTimeout(() => {
      state.toast = null
    }, 3000)
  }

  const hideToast = () => {
    state.toast = null
  }

  return {
    toast: state.toast,
    showToast,
    hideToast
  }
}
