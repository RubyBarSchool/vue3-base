<template>
  <div>
    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
      Hình ảnh (tối đa {{ maxImages }} ảnh)
    </label>
    <div class="space-y-4">
      <div
        class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center cursor-pointer hover:border-primary-500 transition-colors"
        @click="triggerFileInput"
        @dragover.prevent="dragover = true"
        @dragleave.prevent="dragover = false"
        @drop.prevent="handleDrop"
      >
        <Icon name="Upload" :size="32" class="mx-auto mb-2 text-gray-400" />
        <p class="text-sm text-gray-600 dark:text-gray-400">
          Kéo thả ảnh vào đây hoặc click để chọn
        </p>
        <input
          ref="fileInput"
          type="file"
          multiple
          accept="image/*"
          class="hidden"
          @change="handleFileSelect"
        />
      </div>
      
      <div v-if="images.length > 0" class="grid grid-cols-4 gap-4">
        <div
          v-for="(image, index) in images"
          :key="index"
          class="relative group"
        >
          <img
            v-if="typeof image === 'string'"
            :src="image"
            :alt="`Image ${index + 1}`"
            class="w-full h-24 object-cover rounded"
          />
          <img
            v-else
            :src="getImageUrl(image)"
            :alt="`Image ${index + 1}`"
            class="w-full h-24 object-cover rounded"
          />
          <button
            type="button"
            class="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            @click="removeImage(index)"
          >
            <Icon name="X" :size="12" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import imageCompression from 'browser-image-compression'
import Icon from '@/shared/components/atoms/Icon.vue'

interface Props {
  modelValue: (File | string)[]
  maxImages?: number
}

const props = withDefaults(defineProps<Props>(), {
  maxImages: 10,
})

const emit = defineEmits<{
  'update:modelValue': [images: (File | string)[]]
}>()

const fileInput = ref<HTMLInputElement | null>(null)
const dragover = ref(false)

const images = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleFileSelect = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const files = Array.from(target.files || [])
  await processFiles(files)
  if (target) {
    target.value = ''
  }
}

const handleDrop = async (event: DragEvent) => {
  dragover.value = false
  const files = Array.from(event.dataTransfer?.files || [])
  await processFiles(files)
}

const processFiles = async (files: File[]) => {
  const remainingSlots = props.maxImages - images.value.length
  const filesToProcess = files.slice(0, remainingSlots)
  
  const processedFiles = await Promise.all(
    filesToProcess.map(async (file) => {
      try {
        const compressed = await imageCompression(file, {
          maxSizeMB: 1,
          maxWidthOrHeight: 1920,
        })
        return compressed
      } catch (error) {
        console.error('Error compressing image:', error)
        return file
      }
    })
  )
  
  images.value = [...images.value, ...processedFiles]
}

const removeImage = (index: number) => {
  const newImages = [...images.value]
  newImages.splice(index, 1)
  images.value = newImages
}

const getImageUrl = (file: File): string => {
  return URL.createObjectURL(file)
}
</script>

