<template>
  <div class="container mx-auto px-4 py-8">
    <div v-if="isLoading" class="space-y-6">
      <Skeleton height="400" />
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 space-y-4">
          <Skeleton height="40" />
          <Skeleton height="200" />
        </div>
        <Skeleton height="300" />
      </div>
    </div>
    
    <div v-else-if="error" class="text-center py-12">
      <p class="text-red-600 dark:text-red-400">{{ error.message }}</p>
    </div>
    
    <div v-else-if="listing" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Gallery -->
      <div class="lg:col-span-2">
        <div class="bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
          <img
            :src="selectedImage || listing.images[0]"
            :alt="listing.title"
            class="w-full h-96 object-cover"
          />
          <div v-if="listing.images.length > 1" class="flex gap-2 p-4 overflow-x-auto">
            <img
              v-for="(image, index) in listing.images"
              :key="index"
              :src="image"
              :alt="`Image ${index + 1}`"
              :class="[
                'w-20 h-20 object-cover rounded cursor-pointer border-2',
                selectedImage === image ? 'border-primary-600' : 'border-transparent'
              ]"
              @click="selectedImage = image"
            />
          </div>
        </div>
        
        <!-- Details -->
        <div class="mt-6 bg-white dark:bg-gray-800 rounded-lg p-6">
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {{ listing.title }}
          </h1>
          <div class="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6">
            <span>{{ formatter.relativeTime(listing.createdAt) }}</span>
            <span>{{ listing.viewCount || 0 }} lượt xem</span>
          </div>
          <div class="prose dark:prose-invert max-w-none">
            <p class="text-gray-700 dark:text-gray-300 whitespace-pre-line">
              {{ listing.description }}
            </p>
          </div>
        </div>
        
        <!-- Similar Items -->
        <div v-if="similarListings && similarListings.length > 0" class="mt-6">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Sản phẩm tương tự</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ProductCard
              v-for="item in similarListings"
              :key="item.id"
              :listing="item"
            />
          </div>
        </div>
      </div>
      
      <!-- Sidebar -->
      <div class="space-y-6">
        <!-- Price Panel -->
        <div class="bg-white dark:bg-gray-800 rounded-lg p-6">
          <p class="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-4">
            {{ formatter.currency(listing.price) }}
          </p>
          <div class="space-y-2 mb-6">
            <div class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Icon name="MapPin" :size="16" />
              <span>{{ listing.location.name }}</span>
            </div>
            <div class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Icon name="Tag" :size="16" />
              <span>{{ listing.category.name }}</span>
            </div>
          </div>
          <div class="space-y-3">
            <Button variant="primary" full-width @click="handleChat">
              <Icon name="MessageCircle" :size="16" class="mr-2" />
              Chat với người bán
            </Button>
            <Button variant="outline" full-width @click="toggleFavorite">
              <Icon
                :name="isFavorite ? 'Heart' : 'Heart'"
                :size="16"
                class="mr-2"
                :class="isFavorite ? 'fill-red-500 text-red-500' : ''"
              />
              {{ isFavorite ? 'Đã yêu thích' : 'Yêu thích' }}
            </Button>
          </div>
        </div>
        
        <!-- Seller Card -->
        <div class="bg-white dark:bg-gray-800 rounded-lg p-6">
          <h3 class="font-semibold text-gray-900 dark:text-white mb-4">Người bán</h3>
          <div class="flex items-center gap-4">
            <Avatar
              :src="listing.seller.avatar"
              :name="listing.seller.fullName || listing.seller.username"
              size="lg"
            />
            <div>
              <p class="font-medium text-gray-900 dark:text-white">
                {{ listing.seller.fullName || listing.seller.username }}
              </p>
              <p v-if="listing.seller.verified" class="text-sm text-green-600 dark:text-green-400">
                Đã xác minh
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useListingQuery, useSimilarListingsQuery } from '../api/listing.api'
import { useCartStore } from '@/store/cart.store'
import { useAuth } from '@/shared/hooks/useAuth'
import { formatter } from '@/shared/utils/formatter'
import ProductCard from '@/shared/components/organisms/ProductCard.vue'
import Button from '@/shared/components/atoms/Button.vue'
import Icon from '@/shared/components/atoms/Icon.vue'
import Avatar from '@/shared/components/atoms/Avatar.vue'
import Skeleton from '@/shared/components/atoms/Skeleton.vue'

const route = useRoute()
const router = useRouter()
const listingId = computed(() => route.params.id as string)

const { data: listing, isLoading, error } = useListingQuery(listingId.value)
const { data: similarListings } = useSimilarListingsQuery(
  listingId.value,
  listing.value?.category.id || 0
)

const cartStore = useCartStore()
const { isAuthenticated } = useAuth()

const selectedImage = ref<string | null>(null)

const isFavorite = computed(() => {
  if (!listing.value) return false
  return cartStore.isFavorite(listing.value.id)
})

const toggleFavorite = () => {
  if (listing.value) {
    cartStore.toggleFavorite(listing.value.id)
  }
}

const handleChat = () => {
  if (!isAuthenticated.value) {
    router.push('/auth/login?redirect=' + encodeURIComponent(route.fullPath))
    return
  }
  // Navigate to chat room
  router.push(`/chat/${listing.value?.id}`)
}
</script>

