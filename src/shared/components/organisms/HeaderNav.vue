<template>
  <header class="sticky top-0 z-50 bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-800">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-2">
          <Icon name="Store" :size="24" class="text-primary-600" />
          <span class="text-xl font-bold text-gray-900 dark:text-white">TMDT</span>
        </router-link>

        <!-- Search Bar (Desktop) -->
        <div class="hidden md:flex flex-1 max-w-2xl mx-8">
          <SearchBar
            :model-value="searchQuery"
            placeholder="Tìm kiếm sản phẩm..."
            @update:model-value="handleSearch"
            @select="handleSearchSelect"
          />
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-4">
          <Button
            v-if="!isMobile"
            variant="primary"
            @click="$router.push('/post/new')"
          >
            <Icon name="Plus" :size="16" class="mr-1" />
            Đăng tin
          </Button>
          
          <button
            v-if="isAuthenticated"
            class="relative p-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            @click="$router.push('/u/favorites')"
          >
            <Icon name="Heart" :size="20" />
            <span
              v-if="favoritesCount > 0"
              class="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center"
            >
              {{ favoritesCount > 9 ? '9+' : favoritesCount }}
            </span>
          </button>

          <button
            v-if="isAuthenticated"
            class="p-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            @click="$router.push('/chat')"
          >
            <Icon name="MessageCircle" :size="20" />
          </button>

          <div v-if="isAuthenticated" class="relative">
            <button
              class="flex items-center gap-2"
              @click="showUserMenu = !showUserMenu"
            >
              <Avatar :src="user?.avatar" :name="user?.fullName || user?.username" size="sm" />
            </button>
            <div
              v-if="showUserMenu"
              class="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg dark:bg-gray-800 dark:border-gray-700"
            >
              <router-link
                to="/u/listings"
                class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                Tin của tôi
              </router-link>
              <router-link
                :to="`/u/${user?.username}`"
                class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                Hồ sơ
              </router-link>
              <button
                class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                @click="handleLogout"
              >
                Đăng xuất
              </button>
            </div>
          </div>

          <Button
            v-else
            variant="outline"
            size="sm"
            @click="$router.push('/auth/login')"
          >
            Đăng nhập
          </Button>

          <button
            class="p-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            @click="toggleDarkMode"
          >
            <Icon :name="darkMode ? 'Sun' : 'Moon'" :size="20" />
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/shared/hooks/useAuth'
import { useCartStore } from '@/store/cart.store'
import { usePreferenceStore } from '@/store/preference.store'
import { useResponsive } from '@/shared/hooks/useResponsive'
import SearchBar from '../molecules/SearchBar.vue'
import Button from '../atoms/Button.vue'
import Icon from '../atoms/Icon.vue'
import Avatar from '../atoms/Avatar.vue'

const router = useRouter()
const { user, isAuthenticated, logout } = useAuth()
const cartStore = useCartStore()
const preferenceStore = usePreferenceStore()
const { isMobile } = useResponsive()

const searchQuery = ref('')
const showUserMenu = ref(false)

const favoritesCount = computed(() => cartStore.favoritesCount)
const darkMode = computed(() => preferenceStore.darkMode)

const handleSearch = (value: string) => {
  searchQuery.value = value
}

const handleSearchSelect = (suggestion: string) => {
  router.push({ name: 'search', query: { q: suggestion } })
}

const handleLogout = () => {
  logout()
  showUserMenu.value = false
  router.push('/')
}

const toggleDarkMode = () => {
  preferenceStore.toggleDarkMode()
}

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  if (!target.closest('.relative')) {
    showUserMenu.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

