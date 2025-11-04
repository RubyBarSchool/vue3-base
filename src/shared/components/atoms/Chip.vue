<template>
  <button
    :class="chipClasses"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  selected?: boolean
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  selected: false,
  disabled: false,
  size: 'md',
})

defineEmits<{
  click: [event: MouseEvent]
}>()

const chipClasses = computed(() => {
  const base = 'inline-flex items-center justify-center font-medium rounded-full transition-colors focus-ring disabled:opacity-50 disabled:cursor-not-allowed'
  
  const selected = props.selected
    ? 'bg-primary-600 text-white hover:bg-primary-700'
    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
  
  const sizes = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-1.5 text-sm',
    lg: 'px-5 py-2 text-base',
  }
  
  return [base, selected, sizes[props.size]].join(' ')
})
</script>

