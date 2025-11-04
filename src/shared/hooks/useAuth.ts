import { computed } from 'vue'
import { useAuthStore } from '@/store/auth.store'

export function useAuth() {
  const authStore = useAuthStore()

  return {
    user: computed(() => authStore.user),
    isAuthenticated: computed(() => authStore.isAuthenticated),
    token: computed(() => authStore.token),
    login: authStore.login,
    logout: authStore.logout,
    setUser: authStore.setUser,
  }
}

