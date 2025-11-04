<template>
  <DefaultLayout>
    <div class="container mx-auto px-4 py-8 max-w-4xl">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Sửa tin đăng</h1>
      
      <div v-if="isLoading">
        <Skeleton height="400" />
      </div>
      <div v-else-if="error">
        <p class="text-red-600 dark:text-red-400">{{ error.message }}</p>
      </div>
      <AdForm
        v-else-if="listing"
        :listing="listing"
        @submit="handleSubmit"
      />
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useListingQuery } from '@/domains/catalog/api/listing.api'
import { useUpdateListingMutation } from '@/domains/catalog/api/listing.api'
import DefaultLayout from '@/app/layouts/DefaultLayout.vue'
import AdForm from '../components/AdForm.vue'
import Skeleton from '@/shared/components/atoms/Skeleton.vue'

const route = useRoute()
const router = useRouter()
const listingId = computed(() => route.params.id as string)

const { data: listing, isLoading, error } = useListingQuery(listingId.value)
const { mutate: updateListing, isPending } = useUpdateListingMutation()

const handleSubmit = (formData: FormData) => {
  updateListing(
    { id: listingId.value, formData },
    {
      onSuccess: (data) => {
        router.push(`/listing/${data.id}`)
      },
    }
  )
}
</script>

