<template>
  <nav class="flex items-center justify-center gap-2" aria-label="Pagination">
    <Button
      variant="outline"
      size="sm"
      :disabled="currentPage === 1"
      @click="$emit('change', currentPage - 1)"
    >
      <Icon name="ChevronLeft" :size="16" />
    </Button>
    
    <template v-for="page in visiblePages" :key="page">
      <Button
        v-if="typeof page === 'number'"
        :variant="page === currentPage ? 'primary' : 'outline'"
        size="sm"
        @click="$emit('change', page)"
      >
        {{ page }}
      </Button>
      <span v-else class="px-2">...</span>
    </template>
    
    <Button
      variant="outline"
      size="sm"
      :disabled="currentPage === totalPages"
      @click="$emit('change', currentPage + 1)"
    >
      <Icon name="ChevronRight" :size="16" />
    </Button>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Button from '../atoms/Button.vue'
import Icon from '../atoms/Icon.vue'

interface Props {
  currentPage: number
  totalPages: number
  maxVisible?: number
}

const props = withDefaults(defineProps<Props>(), {
  maxVisible: 5,
})

defineEmits<{
  change: [page: number]
}>()

const visiblePages = computed(() => {
  const pages: (number | string)[] = []
  const { currentPage, totalPages, maxVisible } = props
  
  if (totalPages <= maxVisible) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i)
    }
  } else {
    if (currentPage <= 3) {
      for (let i = 1; i <= 4; i++) {
        pages.push(i)
      }
      pages.push('...')
      pages.push(totalPages)
    } else if (currentPage >= totalPages - 2) {
      pages.push(1)
      pages.push('...')
      for (let i = totalPages - 3; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      pages.push(1)
      pages.push('...')
      for (let i = currentPage - 1; i <= currentPage + 1; i++) {
        pages.push(i)
      }
      pages.push('...')
      pages.push(totalPages)
    }
  }
  
  return pages
})
</script>

