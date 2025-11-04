<template>
  <AuthLayout>
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
        {{ action === 'login' ? 'Đăng nhập' : action === 'register' ? 'Đăng ký' : 'Đặt lại mật khẩu' }}
      </h2>
      
      <form v-if="action === 'login'" @submit.prevent="handleLogin" class="space-y-4">
        <TextInput
          v-model="loginForm.email"
          type="email"
          label="Email"
          placeholder="email@example.com"
          required
        />
        <TextInput
          v-model="loginForm.password"
          type="password"
          label="Mật khẩu"
          placeholder="••••••••"
          required
        />
        <Button type="submit" variant="primary" full-width :loading="isLoading">
          Đăng nhập
        </Button>
        <div class="text-center text-sm">
          <router-link
            to="/auth/register"
            class="text-primary-600 hover:text-primary-700 dark:text-primary-400"
          >
            Chưa có tài khoản? Đăng ký
          </router-link>
        </div>
      </form>
      
      <form v-else-if="action === 'register'" @submit.prevent="handleRegister" class="space-y-4">
        <TextInput
          v-model="registerForm.username"
          label="Tên đăng nhập"
          placeholder="username"
          required
        />
        <TextInput
          v-model="registerForm.email"
          type="email"
          label="Email"
          placeholder="email@example.com"
          required
        />
        <TextInput
          v-model="registerForm.password"
          type="password"
          label="Mật khẩu"
          placeholder="••••••••"
          required
        />
        <TextInput
          v-model="registerForm.confirmPassword"
          type="password"
          label="Xác nhận mật khẩu"
          placeholder="••••••••"
          required
        />
        <Button type="submit" variant="primary" full-width :loading="isLoading">
          Đăng ký
        </Button>
        <div class="text-center text-sm">
          <router-link
            to="/auth/login"
            class="text-primary-600 hover:text-primary-700 dark:text-primary-400"
          >
            Đã có tài khoản? Đăng nhập
          </router-link>
        </div>
      </form>
    </div>
  </AuthLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth.store'
import AuthLayout from '@/app/layouts/AuthLayout.vue'
import TextInput from '@/shared/components/atoms/TextInput.vue'
import Button from '@/shared/components/atoms/Button.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const action = computed(() => route.params.action as string || 'login')

const loginForm = ref({
  email: '',
  password: '',
})

const registerForm = ref({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
})

const isLoading = ref(false)

const handleLogin = async () => {
  isLoading.value = true
  // Mock login - replace with actual API call
  setTimeout(() => {
    authStore.login(
      {
        id: '1',
        username: 'user',
        email: loginForm.value.email,
      },
      'mock_token',
      'mock_refresh_token'
    )
    isLoading.value = false
    const redirect = route.query.redirect as string || '/'
    router.push(redirect)
  }, 1000)
}

const handleRegister = async () => {
  if (registerForm.value.password !== registerForm.value.confirmPassword) {
    alert('Mật khẩu xác nhận không khớp')
    return
  }
  isLoading.value = true
  // Mock register - replace with actual API call
  setTimeout(() => {
    authStore.login(
      {
        id: '1',
        username: registerForm.value.username,
        email: registerForm.value.email,
      },
      'mock_token',
      'mock_refresh_token'
    )
    isLoading.value = false
    router.push('/')
  }, 1000)
}
</script>

