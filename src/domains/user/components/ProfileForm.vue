<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div>
      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        Avatar
      </label>
      <div class="flex items-center gap-4">
        <Avatar :src="form.avatar" :name="form.fullName || form.username" size="xl" />
        <Button variant="outline" type="button" @click="triggerFileInput">
          Đổi avatar
        </Button>
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          class="hidden"
          @change="handleAvatarChange"
        />
      </div>
    </div>
    
    <TextInput
      v-model="form.username"
      label="Tên đăng nhập"
      disabled
    />
    
    <TextInput
      v-model="form.fullName"
      label="Họ và tên"
      placeholder="Nhập họ và tên"
    />
    
    <TextInput
      v-model="form.email"
      type="email"
      label="Email"
      placeholder="email@example.com"
    />
    
    <TextInput
      v-model="form.phone"
      label="Số điện thoại"
      placeholder="0901234567"
    />
    
    <div class="flex gap-4">
      <Button type="submit" variant="primary" :loading="isSubmitting">
        Lưu thay đổi
      </Button>
      <Button type="button" variant="outline" @click="$router.back()">
        Hủy
      </Button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useAuth } from '@/shared/hooks/useAuth'
import TextInput from '@/shared/components/atoms/TextInput.vue'
import Button from '@/shared/components/atoms/Button.vue'
import Avatar from '@/shared/components/atoms/Avatar.vue'

const { user } = useAuth()

const form = reactive({
  username: user.value?.username || '',
  fullName: user.value?.fullName || '',
  email: user.value?.email || '',
  phone: user.value?.phone || '',
  avatar: user.value?.avatar || '',
})

const fileInput = ref<HTMLInputElement | null>(null)
const isSubmitting = ref(false)

const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleAvatarChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    form.avatar = URL.createObjectURL(file)
  }
}

const handleSubmit = () => {
  isSubmitting.value = true
  // Mock save - replace with actual API call
  setTimeout(() => {
    isSubmitting.value = false
    alert('Đã cập nhật thông tin')
  }, 1000)
}
</script>

