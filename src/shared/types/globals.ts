export interface ApiResponse<T = unknown> {
  data: T
  message?: string
  success?: boolean
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
  cursor?: string
}

export interface ApiError {
  message: string
  code?: string | number
  errors?: Record<string, string[]>
}

export interface Location {
  id: string | number
  name: string
  slug?: string
  parentId?: string | number
}

export interface Category {
  id: string | number
  name: string
  slug: string
  icon?: string
  parentId?: string | number | null
  children?: Category[]
}

export interface User {
  id: string | number
  username: string
  email?: string
  fullName?: string
  avatar?: string
  phone?: string
  verified?: boolean
  location?: Location
}

export interface Listing {
  id: string | number
  title: string
  description: string
  price: number
  images: string[]
  category: Category
  location: Location
  seller: User
  condition?: 'new' | 'used' | 'refurbished'
  status?: 'active' | 'sold' | 'pending' | 'draft'
  createdAt: string
  updatedAt: string
  viewCount?: number
  favoriteCount?: number
}

export interface ListingFilters {
  category?: string
  location?: string
  priceMin?: number
  priceMax?: number
  condition?: string
  sort?: 'newest' | 'oldest' | 'price_asc' | 'price_desc' | 'popular'
  pageSize?: number
  cursor?: string
}

export interface SearchParams extends ListingFilters {
  q?: string
}

export interface ChatMessage {
  id: string | number
  roomId: string | number
  senderId: string | number
  content: string
  type?: 'text' | 'image' | 'system'
  createdAt: string
}

export interface ChatRoom {
  id: string | number
  listingId?: string | number
  participants: User[]
  lastMessage?: ChatMessage
  unreadCount?: number
  updatedAt: string
}

