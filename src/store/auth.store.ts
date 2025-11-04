import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/shared/types/globals'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('auth_token'))
  const refreshToken = ref<string | null>(localStorage.getItem('refresh_token'))

  const isAuthenticated = computed(() => !!token.value && !!user.value)

  const setUser = (userData: User | null) => {
    user.value = userData
  }

  const setToken = (newToken: string | null) => {
    token.value = newToken
    if (newToken) {
      localStorage.setItem('auth_token', newToken)
    } else {
      localStorage.removeItem('auth_token')
    }
  }

  const setRefreshToken = (newRefreshToken: string | null) => {
    refreshToken.value = newRefreshToken
    if (newRefreshToken) {
      localStorage.setItem('refresh_token', newRefreshToken)
    } else {
      localStorage.removeItem('refresh_token')
    }
  }

  const login = (userData: User, authToken: string, refreshTokenValue: string) => {
    setUser(userData)
    setToken(authToken)
    setRefreshToken(refreshTokenValue)
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    setRefreshToken(null)
  }

  return {
    user,
    token,
    refreshToken,
    isAuthenticated,
    setUser,
    setToken,
    setRefreshToken,
    login,
    logout,
  }
})

