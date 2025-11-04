<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full">
      <div class="text-center mb-8">
        <router-link to="/" class="inline-flex items-center gap-2">
          <Icon name="Store" :size="32" class="text-primary-600" />
          <span class="text-2xl font-bold text-gray-900 dark:text-white">TMDT</span>
        </router-link>
      </div>
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import Icon from '@/shared/components/atoms/Icon.vue'
</script>

