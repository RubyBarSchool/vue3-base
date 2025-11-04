import { useInfiniteQuery, useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import axios from '@/shared/utils/axios'
import { QUERY_KEYS, STALE_TIME } from '@/shared/utils/constants'
import type { Listing, ListingFilters, PaginatedResponse } from '@/shared/types/globals'

export const useListingsInfiniteQuery = (filters: ListingFilters = {}) => {
  return useInfiniteQuery({
    queryKey: QUERY_KEYS.listings.list(filters),
    queryFn: async ({ pageParam = '' }) => {
      const params = new URLSearchParams()
      if (filters.category) params.append('category', filters.category)
      if (filters.location) params.append('loc', filters.location)
      if (filters.priceMin) params.append('priceMin', String(filters.priceMin))
      if (filters.priceMax) params.append('priceMax', String(filters.priceMax))
      if (filters.condition) params.append('condition', filters.condition)
      if (filters.sort) params.append('sort', filters.sort)
      params.append('pageSize', String(filters.pageSize || 20))
      if (pageParam) params.append('cursor', pageParam)

      const { data } = await axios.get<PaginatedResponse<Listing>>(`/listings?${params.toString()}`)
      return data
    },
    getNextPageParam: (lastPage) => {
      return lastPage.hasMore ? lastPage.cursor : undefined
    },
    initialPageParam: '',
    staleTime: STALE_TIME.LISTINGS,
  })
}

export const useListingQuery = (id: string | number) => {
  return useQuery({
    queryKey: QUERY_KEYS.listings.detail(id),
    queryFn: async () => {
      const { data } = await axios.get<Listing>(`/listings/${id}`)
      return data
    },
    staleTime: STALE_TIME.DETAIL,
    enabled: !!id,
  })
}

export const useSimilarListingsQuery = (listingId: string | number, categoryId: string | number) => {
  return useQuery({
    queryKey: [...QUERY_KEYS.listings.all, 'similar', listingId],
    queryFn: async () => {
      const { data } = await axios.get<Listing[]>(`/listings/${listingId}/similar`, {
        params: { categoryId },
      })
      return data
    },
    staleTime: STALE_TIME.LISTINGS,
  })
}

export const useCreateListingMutation = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (formData: FormData) => {
      const { data } = await axios.post<Listing>('/listings', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.listings.all })
    },
  })
}

export const useUpdateListingMutation = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async ({ id, formData }: { id: string | number; formData: FormData }) => {
      const { data } = await axios.put<Listing>(`/listings/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      return data
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.listings.detail(variables.id) })
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.listings.all })
    },
  })
}

