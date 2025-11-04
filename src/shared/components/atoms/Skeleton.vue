<template>
  <div :class="skeletonClasses" :style="skeletonStyle" />
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  width?: string | number
  height?: string | number
  rounded?: boolean | 'full'
  variant?: 'text' | 'circular' | 'rectangular'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'rectangular',
})

const skeletonClasses = computed(() => {
  const base = 'skeleton bg-gray-200 dark:bg-gray-700'
  const roundedClass = props.rounded === true ? 'rounded' : props.rounded === 'full' ? 'rounded-full' : ''
  const variantClass = props.variant === 'text' ? 'h-4' : ''
  
  return [base, roundedClass, variantClass].filter(Boolean).join(' ')
})

const skeletonStyle = computed(() => {
  const style: Record<string, string> = {}
  if (props.width) {
    style.width = typeof props.width === 'number' ? `${props.width}px` : props.width
  }
  if (props.height) {
    style.height = typeof props.height === 'number' ? `${props.height}px` : props.height
  }
  return style
})
</script>

