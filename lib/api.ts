import axios from 'axios'
import { clearToken, getToken } from './auth'
import type {
  LoginResponse,
  PixChargeResponse,
  PixKeyType,
  PixOutInitResponse,
  PixOutConfirmResponse,
  PixOutListResponse,
  TedOutPrepareResponse,
  TedOutExecuteResponse,
  TedOutListResponse,
  Transaction,
  UserMe,
  WalletBalance,
  ExtractResponse,
  TransfersResponse,
  EstablishmentListResponse,
  EstablishmentDetails,
  EstablishmentCreatePayload,
} from './types'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3002',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      clearToken()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export const authApi = {
  login: async (email: string, password: string) => {
    try {
      // Tenta login como representante primeiro
      return await api.post<LoginResponse>('/auth/login-representante', { email, password })
    } catch (err) {
      // Se falhar, tenta login como usuário comum
      return await api.post<LoginResponse>('/auth/login', { email, password })
    }
  },

  register: (name: string, email: string, password: string) =>
    api.post('/auth/register', { name, email, password }),
}

export const userApi = {
  me: () => api.get<UserMe>('/users/me'),
}

export const walletApi = {
  balance: () => api.get<WalletBalance>('/wallet'),
  extract: (params?: { page?: number; perPage?: number }) =>
    api.get<ExtractResponse>('/wallet/extract', { params }),
  transfers: (params?: { page?: number; perPage?: number }) =>
    api.get<TransfersResponse>('/wallet/transfers', { params }),
}

export const transactionsApi = {
  list: () => api.get<Transaction[]>('/transactions'),

  simulate: (payload: import('./types').SimulateTransactionPayload) =>
    api.post<import('./types').SimulateTransactionResponse>(
      '/transactions/simulate',
      payload,
    ),
}

export const pixApi = {
  create: (
    amount: number,
    description?: string,
    provider?: 'auto' | 'fake' | 'paytime',
  ) =>
    api.post<PixChargeResponse>('/pix/create', {
      amount,
      description,
      provider,
    }),

  simulate: (chargeId: string) =>
    api.post(`/pix/${chargeId}/simulate`),
}

export const pixOutApi = {
  init: (type: PixKeyType, key?: string, hash_code?: string, description?: string) =>
    api.post<PixOutInitResponse>('/pix-out/init', { type, key, hash_code, description }),

  confirm: (intentId: string, amount: number, pin: string, description?: string) =>
    api.post<PixOutConfirmResponse>('/pix-out/confirm', {
      intentId,
      amount,
      pin,
      description,
    }),

  list: (params?: { page?: number; perPage?: number }) =>
    api.get<PixOutListResponse>('/pix-out', { params }),
}

export const tedOutApi = {
  prepare: (data: {
    first_name: string
    last_name: string
    document: string
    phone_number: string
    email: string
    bank_account: {
      bank_code: string
      routing_number: string
      routing_check_digit?: string
      account_number: string
      account_check_digit: string
      type: 'CHECKING' | 'SAVINGS'
    }
    amount: number
    expected_at?: string
    description?: string
  }) => api.post<TedOutPrepareResponse>('/ted-out/prepare', data),

  execute: (intentId: string, pin: string) =>
    api.post<TedOutExecuteResponse>('/ted-out/execute', { intentId, pin }),

  list: (params?: { page?: number; perPage?: number }) =>
    api.get<TedOutListResponse>('/ted-out', { params }),
}

export const establishmentsApi = {
  list: (params?: {
    search?: string
    status?: string
    page?: number
    limit?: number
  }) => api.get<EstablishmentListResponse>('/establishments', { params }),

  get: (id: string) => api.get<EstablishmentDetails>(`/establishments/${id}`),

  create: (payload: EstablishmentCreatePayload) =>
    api.post<EstablishmentDetails>('/establishments', payload),

  update: (id: string, payload: Partial<EstablishmentDetails>) =>
    api.patch<EstablishmentDetails>(`/establishments/${id}`, payload),

  remove: (id: string) => api.delete(`/establishments/${id}`),
}

// Marketplace API
export const marketplaceApi = {
  listEstablishments: (params?: {
    search?: string
    filters?: Record<string, any>
    page?: number
    perPage?: number
    sorters?: Array<{ column: string; direction: string }>
  }) =>
    api.get('/v1/marketplace/establishments', {
      params: {
        ...params,
        filters: params?.filters ? JSON.stringify(params.filters) : undefined,
        sorters: params?.sorters ? JSON.stringify(params.sorters) : undefined,
      },
      headers: {
        'integration-key': process.env.NEXT_PUBLIC_INTEGRATION_KEY || '',
        'x-token': process.env.NEXT_PUBLIC_X_TOKEN || '',
      },
    }),
}

export default api
