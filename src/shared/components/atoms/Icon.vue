<template>
  <component :is="iconComponent" :class="iconClasses" />
</template>

<script setup lang="ts">
import { computed, h } from 'vue'
import * as LucideIcons from 'lucide-vue-next'

interface Props {
  name: string
  size?: number | string
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 20,
})

const iconComponent = computed(() => {
  const Icon = (LucideIcons as Record<string, unknown>)[props.name]
  if (!Icon) {
    console.warn(`Icon "${props.name}" not found`)
    return () => h('div', { class: 'w-5 h-5' })
  }
  return Icon
})

const iconClasses = computed(() => {
  return [
    'inline-block',
    props.class,
  ].filter(Boolean).join(' ')
})
</script>

