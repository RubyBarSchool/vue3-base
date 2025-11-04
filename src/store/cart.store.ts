import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Listing } from '@/shared/types/globals'

export const useCartStore = defineStore('cart', () => {
  const favorites = ref<Set<string | number>>(new Set())
  const cartItems = ref<Listing[]>([])

  const favoritesCount = computed(() => favorites.value.size)
  const cartCount = computed(() => cartItems.value.length)

  const addToFavorites = (listingId: string | number) => {
    favorites.value.add(listingId)
  }

  const removeFromFavorites = (listingId: string | number) => {
    favorites.value.delete(listingId)
  }

  const toggleFavorite = (listingId: string | number) => {
    if (favorites.value.has(listingId)) {
      removeFromFavorites(listingId)
    } else {
      addToFavorites(listingId)
    }
  }

  const isFavorite = (listingId: string | number) => {
    return favorites.value.has(listingId)
  }

  const addToCart = (listing: Listing) => {
    if (!cartItems.value.find((item) => item.id === listing.id)) {
      cartItems.value.push(listing)
    }
  }

  const removeFromCart = (listingId: string | number) => {
    const index = cartItems.value.findIndex((item) => item.id === listingId)
    if (index > -1) {
      cartItems.value.splice(index, 1)
    }
  }

  return {
    favorites,
    cartItems,
    favoritesCount,
    cartCount,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    addToCart,
    removeFromCart,
  }
})

