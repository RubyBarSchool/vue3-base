export const PAGE_SIZE = 20
export const INFINITE_SCROLL_THRESHOLD = 0.8
export const DEBOUNCE_DELAY = 300
export const API_TIMEOUT = 10000
export const MAX_RETRY_ATTEMPTS = 3

export const STALE_TIME = {
  LISTINGS: 30 * 1000, // 30 seconds
  DETAIL: 60 * 1000, // 60 seconds
  CATEGORIES: 5 * 60 * 1000, // 5 minutes
  USER: 2 * 60 * 1000, // 2 minutes
} as const

export const QUERY_KEYS = {
  listings: {
    all: ['listings'] as const,
    lists: () => [...QUERY_KEYS.listings.all, 'list'] as const,
    list: (filters: Record<string, unknown>) => [...QUERY_KEYS.listings.lists(), filters] as const,
    details: () => [...QUERY_KEYS.listings.all, 'detail'] as const,
    detail: (id: string | number) => [...QUERY_KEYS.listings.details(), id] as const,
  },
  categories: {
    all: ['categories'] as const,
    tree: () => [...QUERY_KEYS.categories.all, 'tree'] as const,
  },
  search: {
    all: ['search'] as const,
    query: (params: Record<string, unknown>) => [...QUERY_KEYS.search.all, params] as const,
  },
  auth: {
    all: ['auth'] as const,
    me: () => [...QUERY_KEYS.auth.all, 'me'] as const,
  },
  favorites: {
    all: ['favorites'] as const,
    lists: () => [...QUERY_KEYS.favorites.all, 'list'] as const,
  },
  chat: {
    all: ['chat'] as const,
    rooms: () => [...QUERY_KEYS.chat.all, 'rooms'] as const,
    messages: (roomId: string | number) => [...QUERY_KEYS.chat.all, 'messages', roomId] as const,
  },
} as const

