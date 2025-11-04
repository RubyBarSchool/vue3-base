import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUIStore = defineStore('ui', () => {
  const sidebarOpen = ref(false)
  const mobileMenuOpen = ref(false)
  const filtersPanelOpen = ref(false)
  const loading = ref(false)
  const toast = ref<Array<{ id: string; message: string; type: 'success' | 'error' | 'info' }>>([])

  const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value
  }

  const toggleMobileMenu = () => {
    mobileMenuOpen.value = !mobileMenuOpen.value
  }

  const toggleFiltersPanel = () => {
    filtersPanelOpen.value = !filtersPanelOpen.value
  }

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString()
    toast.value.push({ id, message, type })
    setTimeout(() => {
      removeToast(id)
    }, 5000)
  }

  const removeToast = (id: string) => {
    const index = toast.value.findIndex((t) => t.id === id)
    if (index > -1) {
      toast.value.splice(index, 1)
    }
  }

  return {
    sidebarOpen,
    mobileMenuOpen,
    filtersPanelOpen,
    loading,
    toast,
    toggleSidebar,
    toggleMobileMenu,
    toggleFiltersPanel,
    showToast,
    removeToast,
  }
})

