<template>
  <QueryClientProvider>
    <I18nProvider>
      <ThemeProvider>
        <RouterView />
      </ThemeProvider>
    </I18nProvider>
  </QueryClientProvider>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import { QueryClientProvider } from './providers/QueryClientProvider.vue'
import { I18nProvider } from './providers/I18nProvider.vue'
import { ThemeProvider } from './providers/ThemeProvider.vue'
</script>

