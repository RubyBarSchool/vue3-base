<template>
  <DefaultLayout>
    <div class="container mx-auto px-4 py-8 max-w-4xl">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Đăng tin mới</h1>
      
      <AdForm @submit="handleSubmit" />
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCreateListingMutation } from '@/domains/catalog/api/listing.api'
import DefaultLayout from '@/app/layouts/DefaultLayout.vue'
import AdForm from '../components/AdForm.vue'

const router = useRouter()
const { mutate: createListing, isPending } = useCreateListingMutation()

const handleSubmit = (formData: FormData) => {
  createListing(formData, {
    onSuccess: (data) => {
      router.push(`/listing/${data.id}`)
    },
  })
}
</script>

