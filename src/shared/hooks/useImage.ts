import { ref, onMounted } from 'vue'

export function useImage(src: string) {
  const imageSrc = ref<string | null>(null)
  const isLoading = ref(true)
  const error = ref<Error | null>(null)

  const loadImage = () => {
    const img = new Image()
    img.onload = () => {
      imageSrc.value = src
      isLoading.value = false
    }
    img.onerror = (e) => {
      error.value = new Error('Failed to load image')
      isLoading.value = false
    }
    img.src = src
  }

  onMounted(() => {
    loadImage()
  })

  return {
    imageSrc,
    isLoading,
    error,
    reload: loadImage,
  }
}

