import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/store/auth.store'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/domains/catalog/pages/HomePage.vue'),
  },
  {
    path: '/c/:categorySlug',
    name: 'category',
    component: () => import('@/domains/catalog/pages/CategoryPage.vue'),
  },
  {
    path: '/s',
    name: 'search',
    component: () => import('@/domains/search/pages/SearchPage.vue'),
  },
  {
    path: '/listing/:id',
    name: 'listing-detail',
    component: () => import('@/domains/catalog/pages/ListingDetailPage.vue'),
  },
  {
    path: '/post/new',
    name: 'post-new',
    component: () => import('@/domains/post/pages/PostAdPage.vue'),
    meta: { requireAuth: true },
  },
  {
    path: '/post/:id/edit',
    name: 'post-edit',
    component: () => import('@/domains/post/pages/EditAdPage.vue'),
    meta: { requireAuth: true },
  },
  {
    path: '/u/:username',
    name: 'profile',
    component: () => import('@/domains/user/pages/ProfilePage.vue'),
  },
  {
    path: '/u/favorites',
    name: 'favorites',
    component: () => import('@/domains/user/pages/FavoritesPage.vue'),
    meta: { requireAuth: true },
  },
  {
    path: '/u/listings',
    name: 'my-listings',
    component: () => import('@/domains/user/pages/MyListingsPage.vue'),
    meta: { requireAuth: true },
  },
  {
    path: '/chat',
    name: 'chat-list',
    component: () => import('@/domains/chat/pages/ChatListPage.vue'),
    meta: { requireAuth: true },
  },
  {
    path: '/chat/:roomId',
    name: 'chat-room',
    component: () => import('@/domains/chat/pages/ChatRoomPage.vue'),
    meta: { requireAuth: true },
  },
  {
    path: '/auth/:action',
    name: 'auth',
    component: () => import('@/domains/user/pages/AuthPage.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/shared/components/pages/NotFoundPage.vue'),
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else if (to.hash) {
      return { el: to.hash }
    } else {
      return { top: 0 }
    }
  },
})

// Route guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if (to.meta.requireAuth && !authStore.isAuthenticated) {
    next({
      name: 'auth',
      params: { action: 'login' },
      query: { redirect: to.fullPath },
    })
  } else {
    next()
  }
})

export default router

