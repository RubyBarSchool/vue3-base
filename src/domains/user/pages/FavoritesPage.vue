<template>
  <DefaultLayout>
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Yêu thích</h1>
      
      <div v-if="favorites.length === 0" class="text-center py-12">
        <p class="text-gray-500 dark:text-gray-400">Chưa có sản phẩm yêu thích nào</p>
      </div>
      
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard
          v-for="listing in favorites"
          :key="listing.id"
          :listing="listing"
        />
      </div>
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '@/store/cart.store'
import DefaultLayout from '@/app/layouts/DefaultLayout.vue'
import ProductCard from '@/shared/components/organisms/ProductCard.vue'

const cartStore = useCartStore()

// This is a mock - in real app, fetch from API
const favorites = computed(() => [])
</script>

