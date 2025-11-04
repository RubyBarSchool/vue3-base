import { useInfiniteQuery } from '@tanstack/vue-query'
import axios from '@/shared/utils/axios'
import { QUERY_KEYS, STALE_TIME } from '@/shared/utils/constants'
import type { Listing, SearchParams, PaginatedResponse } from '@/shared/types/globals'

export const useSearchInfiniteQuery = (params: SearchParams = {}) => {
  return useInfiniteQuery({
    queryKey: QUERY_KEYS.search.query(params),
    queryFn: async ({ pageParam = '' }) => {
      const searchParams = new URLSearchParams()
      if (params.q) searchParams.append('q', params.q)
      if (params.category) searchParams.append('category', params.category)
      if (params.location) searchParams.append('loc', params.location)
      if (params.priceMin) searchParams.append('priceMin', String(params.priceMin))
      if (params.priceMax) searchParams.append('priceMax', String(params.priceMax))
      if (params.condition) searchParams.append('condition', params.condition)
      if (params.sort) searchParams.append('sort', params.sort)
      searchParams.append('pageSize', String(params.pageSize || 20))
      if (pageParam) searchParams.append('cursor', pageParam)

      const { data } = await axios.get<PaginatedResponse<Listing>>(`/search?${searchParams.toString()}`)
      return data
    },
    getNextPageParam: (lastPage) => {
      return lastPage.hasMore ? lastPage.cursor : undefined
    },
    initialPageParam: '',
    staleTime: STALE_TIME.LISTINGS,
    enabled: !!params.q || Object.keys(params).length > 0,
  })
}

