<template>
  <div class="divide-y divide-gray-200 dark:divide-gray-700">
    <div
      v-for="room in rooms"
      :key="room.id"
      class="p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
      @click="$router.push(`/chat/${room.id}`)"
    >
      <div class="flex items-center gap-4">
        <Avatar
          :src="room.participants[0]?.avatar"
          :name="room.participants[0]?.fullName || room.participants[0]?.username"
          size="md"
        />
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between">
            <p class="font-medium text-gray-900 dark:text-white truncate">
              {{ room.participants[0]?.fullName || room.participants[0]?.username }}
            </p>
            <span v-if="room.lastMessage" class="text-xs text-gray-500 dark:text-gray-400">
              {{ formatter.relativeTime(room.lastMessage.createdAt) }}
            </span>
          </div>
          <p v-if="room.lastMessage" class="text-sm text-gray-500 dark:text-gray-400 truncate">
            {{ room.lastMessage.content }}
          </p>
        </div>
        <Badge v-if="room.unreadCount && room.unreadCount > 0" variant="primary" size="sm">
          {{ room.unreadCount }}
        </Badge>
      </div>
    </div>
    
    <div v-if="rooms.length === 0" class="p-8 text-center text-gray-500 dark:text-gray-400">
      Chưa có tin nhắn nào
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { formatter } from '@/shared/utils/formatter'
import Avatar from '@/shared/components/atoms/Avatar.vue'
import Badge from '@/shared/components/atoms/Badge.vue'
import type { ChatRoom } from '@/shared/types/globals'

const rooms = ref<ChatRoom[]>([])
</script>

