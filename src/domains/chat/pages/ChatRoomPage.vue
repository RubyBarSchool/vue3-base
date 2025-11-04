<template>
  <DefaultLayout>
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto">
        <ChatWindow :room-id="roomId" />
      </div>
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DefaultLayout from '@/app/layouts/DefaultLayout.vue'
import ChatWindow from '../components/ChatWindow.vue'

const route = useRoute()
const roomId = computed(() => route.params.roomId as string)
</script>

