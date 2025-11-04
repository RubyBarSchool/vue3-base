import axios, { AxiosError, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import axiosRetry from 'axios-retry'
import type { Router } from 'vue-router'
import { env } from './env'
import { API_TIMEOUT, MAX_RETRY_ATTEMPTS } from './constants'

let routerInstance: Router | null = null

export const setRouter = (router: Router) => {
  routerInstance = router
}

// Create axios instance
const axiosInstance = axios.create({
  baseURL: env.API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Add auth token
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // Add request ID for tracking
    config.headers['x-request-id'] = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // Add tenant header if needed (for multi-tenant)
    const tenant = localStorage.getItem('tenant_id')
    if (tenant) {
      config.headers['x-tenant-id'] = tenant
    }

    return config
  },
  (error: AxiosError) => {
    return Promise.reject(error)
  }
)

// Response interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

    // Handle 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      // Clear auth data
      localStorage.removeItem('auth_token')
      localStorage.removeItem('refresh_token')

      // Redirect to login if router is available
      if (routerInstance) {
        const currentPath = routerInstance.currentRoute.value.fullPath
        routerInstance.push(`/auth/login?redirect=${encodeURIComponent(currentPath)}`)
      }

      return Promise.reject(error)
    }

    // Handle other errors
    return Promise.reject(error)
  }
)

// Configure retry with exponential backoff
axiosRetry(axiosInstance, {
  retries: MAX_RETRY_ATTEMPTS,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error: AxiosError) => {
    // Only retry on network errors or 5xx errors for GET requests
    if (!error.config) return false
    const isGet = error.config.method?.toLowerCase() === 'get'
    const isNetworkError = !error.response
    const isServerError = error.response?.status && error.response.status >= 500
    return isGet && (isNetworkError || isServerError)
  },
})

// Cancel token helper for route changes
const cancelTokenSource = axios.CancelToken.source()
let currentCancelToken = cancelTokenSource.token

export const getCancelToken = () => currentCancelToken

export const createNewCancelToken = () => {
  const newSource = axios.CancelToken.source()
  currentCancelToken = newSource.token
  return newSource
}

export default axiosInstance

