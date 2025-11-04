<template>
  <DefaultLayout>
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Tin nhắn</h1>
      
      <div class="bg-white dark:bg-gray-800 rounded-lg">
        <ConversationList />
      </div>
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import DefaultLayout from '@/app/layouts/DefaultLayout.vue'
import ConversationList from '../components/ConversationList.vue'
</script>

