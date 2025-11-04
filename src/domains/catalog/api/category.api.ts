import { useQuery } from '@tanstack/vue-query'
import axios from '@/shared/utils/axios'
import { QUERY_KEYS, STALE_TIME } from '@/shared/utils/constants'
import type { Category } from '@/shared/types/globals'

export const useCategoriesQuery = () => {
  return useQuery({
    queryKey: QUERY_KEYS.categories.tree(),
    queryFn: async () => {
      const { data } = await axios.get<Category[]>('/categories/tree')
      return data
    },
    staleTime: STALE_TIME.CATEGORIES,
  })
}

export const useCategoryQuery = (slug: string) => {
  return useQuery({
    queryKey: [...QUERY_KEYS.categories.all, slug],
    queryFn: async () => {
      const { data } = await axios.get<Category>(`/categories/${slug}`)
      return data
    },
    staleTime: STALE_TIME.CATEGORIES,
  })
}

