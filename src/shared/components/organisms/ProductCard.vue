<template>
  <div
    class="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow dark:bg-gray-800 dark:border-gray-700 cursor-pointer"
    @click="router.push(`/listing/${listing.id}`)"
  >
    <!-- Image -->
    <div class="relative aspect-square bg-gray-100 dark:bg-gray-700">
      <img
        v-if="listing.images && listing.images.length > 0"
        :src="listing.images[0]"
        :alt="listing.title"
        class="w-full h-full object-cover"
        loading="lazy"
      />
      <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
        <Icon name="Image" :size="48" />
      </div>
      
      <!-- Favorite Button -->
      <button
        class="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        @click.stop="toggleFavorite"
      >
        <Icon
          :name="isFavorite ? 'Heart' : 'Heart'"
          :size="20"
          :class="isFavorite ? 'text-red-500 fill-red-500' : 'text-gray-600'"
        />
      </button>

      <!-- Condition Badge -->
      <Badge
        v-if="listing.condition"
        :variant="getConditionVariant(listing.condition)"
        class="absolute bottom-2 left-2"
        size="sm"
      >
        {{ getConditionLabel(listing.condition) }}
      </Badge>
    </div>

    <!-- Content -->
    <div class="p-4">
      <h3 class="font-medium text-gray-900 dark:text-gray-100 line-clamp-2 mb-2">
        {{ listing.title }}
      </h3>
      <p class="text-lg font-bold text-primary-600 dark:text-primary-400 mb-2">
        {{ formatter.currency(listing.price) }}
      </p>
      <div class="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Icon name="MapPin" :size="14" />
        <span>{{ listing.location.name }}</span>
      </div>
      <div class="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500 mt-2">
        <Icon name="Clock" :size="12" />
        <span>{{ formatter.relativeTime(listing.createdAt) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Listing } from '@/shared/types/globals'
import { formatter } from '@/shared/utils/formatter'
import { useCartStore } from '@/store/cart.store'
import Badge from '../atoms/Badge.vue'
import Icon from '../atoms/Icon.vue'

interface Props {
  listing: Listing
}

const props = defineProps<Props>()
const router = useRouter()

const cartStore = useCartStore()

const isFavorite = computed(() => cartStore.isFavorite(props.listing.id))

const toggleFavorite = () => {
  cartStore.toggleFavorite(props.listing.id)
}

const getConditionVariant = (condition: string) => {
  const map: Record<string, 'primary' | 'success' | 'warning'> = {
    new: 'success',
    used: 'warning',
    refurbished: 'primary',
  }
  return map[condition] || 'primary'
}

const getConditionLabel = (condition: string) => {
  const map: Record<string, string> = {
    new: 'Mới',
    used: 'Đã sử dụng',
    refurbished: 'Đã làm mới',
  }
  return map[condition] || condition
}
</script>

