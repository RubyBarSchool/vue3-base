<template>
  <span :class="tagClasses" @click="$emit('click', $event)">
    <slot />
    <button
      v-if="closable"
      type="button"
      class="ml-1 hover:text-gray-900 dark:hover:text-gray-100"
      @click.stop="$emit('close', $event)"
    >
      <Icon name="X" :size="12" />
    </button>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Icon from './Icon.vue'

interface Props {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger'
  closable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  closable: false,
})

defineEmits<{
  click: [event: MouseEvent]
  close: [event: MouseEvent]
}>()

const tagClasses = computed(() => {
  const base = 'inline-flex items-center px-2 py-1 text-xs font-medium rounded'
  
  const variants = {
    default: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    primary: 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200',
    success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    danger: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  }
  
  return [base, variants[props.variant]].join(' ')
})
</script>

