<template>
  <slot />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { usePreferenceStore } from '@/store/preference.store'

const preferenceStore = usePreferenceStore()

onMounted(() => {
  // Theme is already initialized in preference store
  // This component can be used for additional theme logic if needed
})
</script>

