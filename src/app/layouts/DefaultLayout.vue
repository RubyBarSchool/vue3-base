<template>
  <div class="flex flex-col min-h-screen">
    <HeaderNav />
    <CategoryBar :categories="categories" />
    <main class="flex-1">
      <Suspense>
        <template #default>
          <slot />
        </template>
        <template #fallback>
          <div class="container mx-auto px-4 py-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Skeleton v-for="i in 8" :key="i" height="300" />
            </div>
          </div>
        </template>
      </Suspense>
    </main>
    <footer class="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-8">
      <div class="container mx-auto px-4">
        <div class="text-center text-gray-600 dark:text-gray-400">
          <p>&copy; 2024 TMDT. All rights reserved.</p>
        </div>
      </div>
    </footer>
    
    <!-- Mobile Bottom Nav -->
    <nav
      v-if="isMobile"
      class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 dark:bg-gray-900 dark:border-gray-800 z-50"
    >
      <div class="flex items-center justify-around h-16">
        <router-link
          to="/"
          class="flex flex-col items-center justify-center flex-1 text-gray-600 dark:text-gray-400"
          active-class="text-primary-600 dark:text-primary-400"
        >
          <Icon name="Home" :size="24" />
          <span class="text-xs mt-1">Trang chủ</span>
        </router-link>
        <router-link
          to="/s"
          class="flex flex-col items-center justify-center flex-1 text-gray-600 dark:text-gray-400"
          active-class="text-primary-600 dark:text-primary-400"
        >
          <Icon name="Search" :size="24" />
          <span class="text-xs mt-1">Tìm kiếm</span>
        </router-link>
        <router-link
          to="/post/new"
          class="flex flex-col items-center justify-center flex-1 text-gray-600 dark:text-gray-400"
          active-class="text-primary-600 dark:text-primary-400"
        >
          <Icon name="Plus" :size="24" />
          <span class="text-xs mt-1">Đăng tin</span>
        </router-link>
        <router-link
          to="/chat"
          class="flex flex-col items-center justify-center flex-1 text-gray-600 dark:text-gray-400"
          active-class="text-primary-600 dark:text-primary-400"
        >
          <Icon name="MessageCircle" :size="24" />
          <span class="text-xs mt-1">Tin nhắn</span>
        </router-link>
        <router-link
          :to="isAuthenticated ? `/u/${user?.username}` : '/auth/login'"
          class="flex flex-col items-center justify-center flex-1 text-gray-600 dark:text-gray-400"
          active-class="text-primary-600 dark:text-primary-400"
        >
          <Icon name="User" :size="24" />
          <span class="text-xs mt-1">Tài khoản</span>
        </router-link>
      </div>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCategoriesQuery } from '@/domains/catalog/api/category.api'
import { useAuth } from '@/shared/hooks/useAuth'
import { useResponsive } from '@/shared/hooks/useResponsive'
import HeaderNav from '@/shared/components/organisms/HeaderNav.vue'
import CategoryBar from '@/shared/components/organisms/CategoryBar.vue'
import Skeleton from '@/shared/components/atoms/Skeleton.vue'
import Icon from '@/shared/components/atoms/Icon.vue'

const { isMobile } = useResponsive()
const { user, isAuthenticated } = useAuth()

const { data: categoriesData } = useCategoriesQuery()
const categories = ref(categoriesData.value || [])

onMounted(() => {
  if (categoriesData.value) {
    categories.value = categoriesData.value
  }
})
</script>

