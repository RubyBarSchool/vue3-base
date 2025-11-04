<template>
  <div class="flex flex-col items-center justify-center min-h-screen p-4">
    <h1 class="text-6xl font-bold text-gray-900 dark:text-white mb-4">404</h1>
    <p class="text-xl text-gray-600 dark:text-gray-400 mb-8">Trang không tồn tại</p>
    <Button @click="$router.push('/')">Về trang chủ</Button>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import Button from '../atoms/Button.vue'

const router = useRouter()
</script>

