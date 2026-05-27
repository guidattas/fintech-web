'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { establishmentsApi } from '@/lib/api'
import type {
  EstablishmentDetails,
  EstablishmentListResponse,
} from '@/lib/types'

export function useEstablishmentList(params?: {
  search?: string
  status?: string
  page?: number
  limit?: number
}) {
  return useQuery<EstablishmentListResponse>([
    'establishments',
    params?.search,
    params?.status,
    params?.page,
    params?.limit,
  ], () => establishmentsApi.list(params).then((res) => res.data), {
    keepPreviousData: true,
  })
}

export function useEstablishment(id?: string) {
  return useQuery<EstablishmentDetails>(['establishment', id], () => {
    if (!id) return Promise.reject(new Error('Establishment id is required'))
    return establishmentsApi.get(id).then((res) => res.data)
  }, {
    enabled: !!id,
  })
}

export function useUpdateEstablishment() {
  const queryClient = useQueryClient()

  return useMutation(
    ({ id, payload }: { id: string; payload: Partial<EstablishmentDetails> }) =>
      establishmentsApi.update(id, payload).then((res) => res.data),
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries(['establishment', data.id])
        queryClient.invalidateQueries(['establishments'])
      },
    },
  )
}

export function useDeleteEstablishment() {
  const queryClient = useQueryClient()

  return useMutation((id: string) => establishmentsApi.remove(id), {
    onSuccess: () => {
      queryClient.invalidateQueries(['establishments'])
    },
  })
}
