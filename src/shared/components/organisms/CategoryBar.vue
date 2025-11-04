<template>
  <div class="bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-800">
    <div class="container mx-auto px-4">
      <div class="flex items-center gap-4 overflow-x-auto py-3 scrollbar-hide">
        <Chip
          v-for="category in categories"
          :key="category.id"
          :selected="selectedCategory === category.slug"
          @click="selectCategory(category)"
        >
          <Icon v-if="category.icon" :name="category.icon" :size="16" class="mr-1" />
          {{ category.name }}
        </Chip>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Category } from '@/shared/types/globals'
import Chip from '../atoms/Chip.vue'
import Icon from '../atoms/Icon.vue'

interface Props {
  categories: Category[]
}

const props = defineProps<Props>()

const route = useRoute()
const router = useRouter()

const selectedCategory = computed(() => route.params.categorySlug as string)

const selectCategory = (category: Category) => {
  router.push(`/c/${category.slug}`)
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>

