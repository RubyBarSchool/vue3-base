<template>
  <div :class="avatarClasses" :style="avatarStyle">
    <img
      v-if="src"
      :src="src"
      :alt="alt"
      class="w-full h-full object-cover rounded-full"
      @error="handleError"
    />
    <div
      v-else
      class="w-full h-full flex items-center justify-center bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400 font-medium rounded-full"
    >
      {{ initials }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  src?: string
  alt?: string
  name?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  customSize?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  alt: '',
})

const imageError = ref(false)

const sizes = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
}

const avatarClasses = computed(() => {
  if (props.customSize) return ''
  return sizes[props.size]
})

const avatarStyle = computed(() => {
  if (props.customSize) {
    return {
      width: props.customSize,
      height: props.customSize,
    }
  }
  return {}
})

const initials = computed(() => {
  if (!props.name) return '?'
  const parts = props.name.trim().split(' ')
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }
  return parts[0][0].toUpperCase()
})

const handleError = () => {
  imageError.value = true
}
</script>

