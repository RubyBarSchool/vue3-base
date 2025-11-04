<template>
  <div class="flex gap-2">
    <input
      v-model="message"
      type="text"
      placeholder="Nhập tin nhắn..."
      class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus-ring dark:border-gray-600 dark:bg-gray-700 dark:text-white"
      @keyup.enter="sendMessage"
    />
    <Button variant="primary" @click="sendMessage">
      <Icon name="Send" :size="16" />
    </Button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Button from '@/shared/components/atoms/Button.vue'
import Icon from '@/shared/components/atoms/Icon.vue'

const emit = defineEmits<{
  send: [message: string]
}>()

const message = ref('')

const sendMessage = () => {
  if (message.value.trim()) {
    emit('send', message.value)
    message.value = ''
  }
}
</script>

