<template>
  <div class="container mx-auto px-4 py-8">
    <div v-if="categoryLoading" class="mb-6">
      <Skeleton height="40" width="200" />
    </div>
    <h1 v-else class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
      {{ category?.name || 'Danh mục' }}
    </h1>
    
    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Skeleton v-for="i in 8" :key="i" height="300" />
    </div>
    
    <div v-else-if="error" class="text-center py-12">
      <p class="text-red-600 dark:text-red-400">{{ error.message }}</p>
    </div>
    
    <div v-else-if="listings && listings.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <ProductCard
        v-for="listing in listings"
        :key="listing.id"
        :listing="listing"
      />
    </div>
    
    <div v-else class="text-center py-12">
      <p class="text-gray-500 dark:text-gray-400">Chưa có tin đăng nào trong danh mục này</p>
    </div>
    
    <div v-if="hasNextPage" ref="loadMoreRef" class="mt-8 text-center">
      <Button
        v-if="isFetchingNextPage"
        variant="outline"
        :loading="true"
      >
        Đang tải...
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useListingsInfiniteQuery } from '../api/listing.api'
import { useCategoryQuery } from '../api/category.api'
import { useInfiniteScroll } from '@/shared/hooks/useInfiniteScroll'
import ProductCard from '@/shared/components/organisms/ProductCard.vue'
import Button from '@/shared/components/atoms/Button.vue'
import Skeleton from '@/shared/components/atoms/Skeleton.vue'

const route = useRoute()
const categorySlug = computed(() => route.params.categorySlug as string)

const { data: category, isLoading: categoryLoading } = useCategoryQuery(categorySlug.value)

const { data, isLoading, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useListingsInfiniteQuery({
  category: categorySlug.value,
})

const listings = computed(() => {
  return data.value?.pages.flatMap((page) => page.items) || []
})

const loadMoreRef = ref<HTMLElement | null>(null)

const { observe } = useInfiniteScroll(() => {
  if (hasNextPage.value && !isFetchingNextPage.value) {
    fetchNextPage()
  }
})

watch(loadMoreRef, (el) => {
  if (el) {
    observe(el)
  }
})
</script>

