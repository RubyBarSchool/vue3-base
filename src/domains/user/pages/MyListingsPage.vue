<template>
  <DefaultLayout>
    <div class="container mx-auto px-4 py-8">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Tin đăng của tôi</h1>
        <Button variant="primary" @click="$router.push('/post/new')">
          <Icon name="Plus" :size="16" class="mr-2" />
          Đăng tin mới
        </Button>
      </div>
      
      <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Skeleton v-for="i in 8" :key="i" height="300" />
      </div>
      
      <div v-else-if="listings.length === 0" class="text-center py-12">
        <p class="text-gray-500 dark:text-gray-400 mb-4">Chưa có tin đăng nào</p>
        <Button variant="primary" @click="$router.push('/post/new')">
          Đăng tin ngay
        </Button>
      </div>
      
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard
          v-for="listing in listings"
          :key="listing.id"
          :listing="listing"
        />
      </div>
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import DefaultLayout from '@/app/layouts/DefaultLayout.vue'
import ProductCard from '@/shared/components/organisms/ProductCard.vue'
import Button from '@/shared/components/atoms/Button.vue'
import Icon from '@/shared/components/atoms/Icon.vue'
import Skeleton from '@/shared/components/atoms/Skeleton.vue'

const listings = ref([])
const isLoading = ref(false)
</script>

