<template>
  <div class="relative w-full">
    <div class="relative">
      <Icon
        name="Search"
        class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
        :size="20"
      />
      <input
        :value="modelValue"
        type="text"
        :placeholder="placeholder"
        class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus-ring dark:border-gray-600 dark:bg-gray-800"
        @input="handleInput"
        @focus="$emit('focus', $event)"
        @blur="$emit('blur', $event)"
      />
      <button
        v-if="modelValue"
        type="button"
        class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        @click="clear"
      >
        <Icon name="X" :size="16" />
      </button>
    </div>
    <div
      v-if="showSuggestions && suggestions.length > 0"
      class="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg dark:bg-gray-800 dark:border-gray-700 max-h-60 overflow-y-auto"
    >
      <button
        v-for="(suggestion, index) in suggestions"
        :key="index"
        type="button"
        class="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
        @click="selectSuggestion(suggestion)"
      >
        <Icon name="Search" :size="16" class="text-gray-400" />
        <span>{{ suggestion }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Icon from '../atoms/Icon.vue'

interface Props {
  modelValue: string
  placeholder?: string
  suggestions?: string[]
  showSuggestions?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Tìm kiếm...',
  suggestions: () => [],
  showSuggestions: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  select: [suggestion: string]
}>()

const handleInput = (event: Event) => {
  const value = (event.target as HTMLInputElement).value
  emit('update:modelValue', value)
}

const clear = () => {
  emit('update:modelValue', '')
}

const selectSuggestion = (suggestion: string) => {
  emit('update:modelValue', suggestion)
  emit('select', suggestion)
}
</script>

