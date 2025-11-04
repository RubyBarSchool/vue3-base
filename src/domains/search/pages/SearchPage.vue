<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-6">
      <SearchBar
        :model-value="searchQuery"
        placeholder="Tìm kiếm sản phẩm..."
        @update:model-value="handleSearchInput"
        @select="handleSearchSelect"
      />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <!-- Filters -->
      <div class="lg:col-span-1">
        <div class="bg-white dark:bg-gray-800 rounded-lg p-4 sticky top-20">
          <h3 class="font-semibold text-gray-900 dark:text-white mb-4">Bộ lọc</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Giá từ
              </label>
              <TextInput
                v-model="filters.priceMin"
                type="number"
                placeholder="0"
                @update:model-value="handleFilterChange"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Giá đến
              </label>
              <TextInput
                v-model="filters.priceMax"
                type="number"
                placeholder="Không giới hạn"
                @update:model-value="handleFilterChange"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tình trạng
              </label>
              <select
                v-model="filters.condition"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus-ring dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                @change="handleFilterChange"
              >
                <option value="">Tất cả</option>
                <option value="new">Mới</option>
                <option value="used">Đã sử dụng</option>
                <option value="refurbished">Đã làm mới</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sắp xếp
              </label>
              <select
                v-model="filters.sort"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus-ring dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                @change="handleFilterChange"
              >
                <option value="newest">Mới nhất</option>
                <option value="oldest">Cũ nhất</option>
                <option value="price_asc">Giá tăng dần</option>
                <option value="price_desc">Giá giảm dần</option>
                <option value="popular">Phổ biến</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- Results -->
      <div class="lg:col-span-3">
        <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Skeleton v-for="i in 6" :key="i" height="300" />
        </div>
        
        <div v-else-if="error" class="text-center py-12">
          <p class="text-red-600 dark:text-red-400">{{ error.message }}</p>
        </div>
        
        <div v-else-if="listings && listings.length > 0">
          <div class="mb-4 text-sm text-gray-600 dark:text-gray-400">
            Tìm thấy {{ total }} kết quả
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProductCard
              v-for="listing in listings"
              :key="listing.id"
              :listing="listing"
            />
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
        
        <div v-else class="text-center py-12">
          <p class="text-gray-500 dark:text-gray-400">Không tìm thấy kết quả nào</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSearchInfiniteQuery } from '../api/search.api'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { useInfiniteScroll } from '@/shared/hooks/useInfiniteScroll'
import SearchBar from '@/shared/components/molecules/SearchBar.vue'
import ProductCard from '@/shared/components/organisms/ProductCard.vue'
import TextInput from '@/shared/components/atoms/TextInput.vue'
import Button from '@/shared/components/atoms/Button.vue'
import Skeleton from '@/shared/components/atoms/Skeleton.vue'

const route = useRoute()
const router = useRouter()

const searchQuery = ref((route.query.q as string) || '')
const debouncedSearch = useDebounce(searchQuery, 300)

const filters = ref({
  priceMin: (route.query.priceMin as string) || '',
  priceMax: (route.query.priceMax as string) || '',
  condition: (route.query.condition as string) || '',
  sort: (route.query.sort as string) || 'newest',
})

const searchParams = computed(() => ({
  q: debouncedSearch.value,
  ...filters.value,
  priceMin: filters.value.priceMin ? Number(filters.value.priceMin) : undefined,
  priceMax: filters.value.priceMax ? Number(filters.value.priceMax) : undefined,
}))

const { data, isLoading, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useSearchInfiniteQuery(
  searchParams.value
)

const listings = computed(() => {
  return data.value?.pages.flatMap((page) => page.items) || []
})

const total = computed(() => {
  return data.value?.pages[0]?.total || 0
})

const handleSearchInput = (value: string) => {
  searchQuery.value = value
  updateURL()
}

const handleSearchSelect = (suggestion: string) => {
  searchQuery.value = suggestion
  updateURL()
}

const handleFilterChange = () => {
  updateURL()
}

const updateURL = () => {
  const query: Record<string, string> = {}
  if (searchQuery.value) query.q = searchQuery.value
  if (filters.value.priceMin) query.priceMin = filters.value.priceMin
  if (filters.value.priceMax) query.priceMax = filters.value.priceMax
  if (filters.value.condition) query.condition = filters.value.condition
  if (filters.value.sort) query.sort = filters.value.sort

  router.replace({ query })
}

watch([debouncedSearch, filters], () => {
  updateURL()
}, { deep: true })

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

