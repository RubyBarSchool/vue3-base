import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const usePreferenceStore = defineStore('preference', () => {
  const darkMode = ref<boolean>(() => {
    const saved = localStorage.getItem('darkMode')
    if (saved !== null) {
      return saved === 'true'
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  const language = ref<string>(localStorage.getItem('language') || 'vi')

  // Sync dark mode with HTML class
  watch(
    darkMode,
    (isDark) => {
      if (isDark) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
      localStorage.setItem('darkMode', String(isDark))
    },
    { immediate: true }
  )

  const toggleDarkMode = () => {
    darkMode.value = !darkMode.value
  }

  const setLanguage = (lang: string) => {
    language.value = lang
    localStorage.setItem('language', lang)
  }

  return {
    darkMode,
    language,
    toggleDarkMode,
    setLanguage,
  }
})

