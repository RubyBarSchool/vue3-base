<template>
  <DefaultLayout>
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Hồ sơ</h1>
        
        <div class="bg-white dark:bg-gray-800 rounded-lg p-6">
          <ProfileForm />
        </div>
      </div>
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import DefaultLayout from '@/app/layouts/DefaultLayout.vue'
import ProfileForm from '../components/ProfileForm.vue'
</script>

