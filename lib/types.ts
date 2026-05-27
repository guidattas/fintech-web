export type UserMe = {
  id: string
  nome: string
  email: string
  wallet: { id: string; balance: number } | null
  saldo: number
}

export type WalletBalance = {
  id: string
  balance: number
  saldo: number
  userId: string
  updatedAt: string
}

export type Transaction = {
  id: string
  type: string
  category: string | null
  amount: number
  status: string
  referenceId: string | null
  description: string | null
  walletId: string
  createdAt: string
}

export type LoginResponse = {
  accessToken: string
  refreshToken: string
  user: { id: string; name: string; email: string }
}

export type PixProvider = 'auto' | 'fake' | 'paytime'

export type PixChargeResponse = {
  id: string
  provider?: PixProvider | string
  externalId?: string
  amount: number
  status: string
  qrCode: string
  description?: string
  message?: string
}

export type EstablishmentStatus = 'ENABLED' | 'DISABLED'

export type EstablishmentAddress = {
  id: string
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
  zipCode: string
}

export type EstablishmentResponsible = {
  id: string
  name: string
  cpf: string
  email: string
  phone: string
  birthDate: string
}

export type EstablishmentBanking = {
  id: string
  institution: string
  bankCode: string
  branch: string
  account: string
  accountType: string
}

export type EstablishmentSalesPlan = {
  id: string
  planName: string
  apiTrigger3ds: number
  apiRequired3ds: number
}

export type EstablishmentLimit = {
  id: string
  key: string
  value: number
}

export type EstablishmentPermission = {
  id: string
  name: string
  enabled: boolean
}

export type EstablishmentDocument = {
  id: string
  type: string
  name: string
  url?: string
}

export type EstablishmentSummary = {
  id: string
  brandName: string
  companyName: string
  cnpj: string
  email: string
  phone: string
  activationCode: string
  status: EstablishmentStatus
  createdAt: string
}

export type EstablishmentDetails = EstablishmentSummary & {
  address: EstablishmentAddress
  responsible: EstablishmentResponsible
  banking: EstablishmentBanking
  salesPlan: EstablishmentSalesPlan
  limits: EstablishmentLimit[]
  permissions: EstablishmentPermission[]
  documents: EstablishmentDocument[]
}

export type EstablishmentCreatePayload = Omit<
  EstablishmentDetails,
  'id' | 'createdAt' | 'updatedAt'
>

export type EstablishmentListResponse = {
  data: EstablishmentSummary[]
  total: number
  page: number
  limit: number
}
