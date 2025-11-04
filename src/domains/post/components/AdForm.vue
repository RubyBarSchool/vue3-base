<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div class="bg-white dark:bg-gray-800 rounded-lg p-6">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Thông tin cơ bản</h2>
      
      <div class="space-y-4">
        <TextInput
          v-model="form.title"
          label="Tiêu đề"
          placeholder="Nhập tiêu đề tin đăng"
          :error="errors.title"
          required
        />
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Danh mục
          </label>
          <select
            v-model="form.categoryId"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus-ring dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          >
            <option value="">Chọn danh mục</option>
            <option
              v-for="category in categories"
              :key="category.id"
              :value="category.id"
            >
              {{ category.name }}
            </option>
          </select>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Mô tả
          </label>
          <textarea
            v-model="form.description"
            rows="6"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus-ring dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            placeholder="Mô tả chi tiết về sản phẩm..."
            required
          />
        </div>
      </div>
    </div>
    
    <div class="bg-white dark:bg-gray-800 rounded-lg p-6">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Giá và hình ảnh</h2>
      
      <div class="space-y-4">
        <TextInput
          v-model.number="form.price"
          type="number"
          label="Giá (₫)"
          placeholder="0"
          :error="errors.price"
          required
        />
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Tình trạng
          </label>
          <select
            v-model="form.condition"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus-ring dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          >
            <option value="new">Mới</option>
            <option value="used">Đã sử dụng</option>
            <option value="refurbished">Đã làm mới</option>
          </select>
        </div>
        
        <ImageUploader
          v-model="form.images"
          :max-images="10"
        />
      </div>
    </div>
    
    <div class="bg-white dark:bg-gray-800 rounded-lg p-6">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Địa điểm</h2>
      
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Tỉnh/Thành phố
          </label>
          <select
            v-model="form.locationId"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus-ring dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            required
          >
            <option value="">Chọn địa điểm</option>
            <option value="1">Hà Nội</option>
            <option value="2">Hồ Chí Minh</option>
            <option value="3">Đà Nẵng</option>
          </select>
        </div>
      </div>
    </div>
    
    <div class="flex gap-4">
      <Button type="submit" variant="primary" :loading="isSubmitting" full-width>
        {{ listing ? 'Cập nhật' : 'Đăng tin' }}
      </Button>
      <Button type="button" variant="outline" @click="saveDraft" full-width>
        Lưu nháp
      </Button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useCategoriesQuery } from '@/domains/catalog/api/category.api'
import type { Listing } from '@/shared/types/globals'
import TextInput from '@/shared/components/atoms/TextInput.vue'
import Button from '@/shared/components/atoms/Button.vue'
import ImageUploader from './ImageUploader.vue'

interface Props {
  listing?: Listing
}

const props = defineProps<Props>()

const emit = defineEmits<{
  submit: [formData: FormData]
}>()

const { data: categoriesData } = useCategoriesQuery()
const categories = computed(() => categoriesData.value || [])

const form = reactive({
  title: props.listing?.title || '',
  description: props.listing?.description || '',
  categoryId: props.listing?.category?.id || '',
  price: props.listing?.price || 0,
  condition: props.listing?.condition || 'used',
  locationId: props.listing?.location?.id || '',
  images: props.listing?.images || [],
})

const errors = ref<Record<string, string>>({})
const isSubmitting = ref(false)

const handleSubmit = () => {
  errors.value = {}
  
  if (!form.title.trim()) {
    errors.value.title = 'Vui lòng nhập tiêu đề'
    return
  }
  
  if (!form.categoryId) {
    errors.value.category = 'Vui lòng chọn danh mục'
    return
  }
  
  if (!form.price || form.price <= 0) {
    errors.value.price = 'Vui lòng nhập giá hợp lệ'
    return
  }
  
  if (!form.locationId) {
    errors.value.location = 'Vui lòng chọn địa điểm'
    return
  }
  
  isSubmitting.value = true
  
  const formData = new FormData()
  formData.append('title', form.title)
  formData.append('description', form.description)
  formData.append('categoryId', String(form.categoryId))
  formData.append('price', String(form.price))
  formData.append('condition', form.condition)
  formData.append('locationId', String(form.locationId))
  
  // Append images
  form.images.forEach((image, index) => {
    if (image instanceof File) {
      formData.append(`images[${index}]`, image)
    } else if (typeof image === 'string') {
      formData.append(`imageUrls[${index}]`, image)
    }
  })
  
  emit('submit', formData)
  
  setTimeout(() => {
    isSubmitting.value = false
  }, 1000)
}

const saveDraft = () => {
  localStorage.setItem('ad_draft', JSON.stringify(form))
  alert('Đã lưu nháp')
}

onMounted(() => {
  const draft = localStorage.getItem('ad_draft')
  if (draft && !props.listing) {
    const draftData = JSON.parse(draft)
    Object.assign(form, draftData)
  }
})
</script>

