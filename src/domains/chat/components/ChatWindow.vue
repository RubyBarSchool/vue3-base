<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg flex flex-col h-[600px]">
    <!-- Header -->
    <div class="border-b border-gray-200 dark:border-gray-700 p-4">
      <h3 class="font-semibold text-gray-900 dark:text-white">Chat</h3>
    </div>
    
    <!-- Messages -->
    <div ref="messagesContainer" class="flex-1 overflow-y-auto p-4 space-y-4">
      <div
        v-for="message in messages"
        :key="message.id"
        :class="[
          'flex',
          message.senderId === currentUserId ? 'justify-end' : 'justify-start'
        ]"
      >
        <div
          :class="[
            'max-w-xs lg:max-w-md px-4 py-2 rounded-lg',
            message.senderId === currentUserId
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-white'
          ]"
        >
          <p>{{ message.content }}</p>
          <p
            :class="[
              'text-xs mt-1',
              message.senderId === currentUserId ? 'text-primary-100' : 'text-gray-500'
            ]"
          >
            {{ formatter.relativeTime(message.createdAt) }}
          </p>
        </div>
      </div>
    </div>
    
    <!-- Input -->
    <div class="border-t border-gray-200 dark:border-gray-700 p-4">
      <MessageInput @send="handleSendMessage" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import { useAuth } from '@/shared/hooks/useAuth'
import { formatter } from '@/shared/utils/formatter'
import MessageInput from './MessageInput.vue'
import type { ChatMessage } from '@/shared/types/globals'

interface Props {
  roomId: string
}

const props = defineProps<Props>()

const { user } = useAuth()
const currentUserId = computed(() => user.value?.id || '0')

const messages = ref<ChatMessage[]>([])
const messagesContainer = ref<HTMLElement | null>(null)

const handleSendMessage = (content: string) => {
  if (!content.trim()) return
  
  const newMessage: ChatMessage = {
    id: Date.now(),
    roomId: props.roomId,
    senderId: currentUserId.value,
    content: content.trim(),
    type: 'text',
    createdAt: new Date().toISOString(),
  }
  
  messages.value.push(newMessage)
  
  // Scroll to bottom
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

watch(messagesContainer, () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
})
</script>

