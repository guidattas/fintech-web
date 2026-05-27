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
  userId?: string
  establishmentId?: string
  totalBalance?: number
  blockedBalance?: number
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

export type ExtractEntry = {
  id: string | number
  type: string // FEES, PIX, TED, BILLET, P2P
  modality: string // IN, OUT
  createdAt: string
  description: string | null
  gatewayKey: string | null
  amount: number // já em reais (pode ser negativo para OUT)
  status: string
  oldBalance?: number
  currentBalance?: number
}

export type ExtractResponse = {
  total: number
  perPage: number
  page: number
  lastPage: number
  data: ExtractEntry[]
}

export type TransferParty = {
  name: string | null
  document: string | null
  accountNumber: string | null
  accountType: string | null
}

export type TransferEntry = {
  id: string
  type: string // TED, P2P, PIX, WITHDRAW
  status: string
  amount: number // reais
  originalAmount?: number
  fees?: number
  method: string // IN, OUT
  description: string | null
  pixKey: string | null
  endToEnd: string | null
  gatewayKey: string | null
  gatewayAuthorization: string | null
  expectedAt: string | null
  createdAt: string
  updatedAt: string | null
  payer: TransferParty | null
  recipient: TransferParty | null
}

export type TransfersResponse = {
  total: number
  perPage: number
  page: number
  lastPage: number
  data: TransferEntry[]
}

export type PixKeyType = 'HASH' | 'CPF' | 'CNPJ' | 'EMAIL' | 'PHONE' | 'RANDOM'

export type PixOutRecipient = {
  name: string | null
  document: string | null // mascarado
  bank: string | null
  pixKeyType: string | null
}

export type PixOutInitResponse = {
  intentId: string
  paytimeId: string | null
  status: string
  expiresAt: string
  pixKey: string
  pixKeyType: string
  recipient: PixOutRecipient | null
}

export type PixOutConfirmResponse = {
  intentId: string
  status: string
  amount: number
  confirmedAt: string
  paytimeId: string | null
  paytimeStatus: string | null
}

export type PixOutEntry = {
  id: string
  status: string
  amount: number | null
  pixKey: string
  pixKeyType: string
  description: string | null
  recipientName: string | null
  recipientDocument: string | null
  recipientBank: string | null
  expiresAt: string
  confirmedAt: string | null
  createdAt: string
}

export type PixOutListResponse = {
  total: number
  page: number
  perPage: number
  lastPage: number
  data: PixOutEntry[]
}

export type TedOutPrepareResponse = {
  intentId: string
  status: string
  expiresAt: string
  recipient: {
    name: string
    document: string
    bank: string
    accountType: string
    account: string
  }
  amount: number
}

export type TedOutExecuteResponse = {
  intentId: string
  status: string
  amount: number
  executedAt: string
  paytimeId: string | null
  paytimeStatus: string | null
}

export type TedOutEntry = {
  id: string
  status: string
  amount: number
  recipientName: string
  recipientDocument: string
  bankCode: string
  accountType: string
  description: string | null
  paytimeId: string | null
  paytimeStatus: string | null
  executedAt: string | null
  expiresAt: string
  createdAt: string
}

export type TedOutListResponse = {
  total: number
  page: number
  perPage: number
  lastPage: number
  data: TedOutEntry[]
}

// Transaction Simulate
export type SimulateTransactionPayload = {
  amount: number
  flag_id: 1 | 2 | 3 | 4 | 5 | 6 | 8
  gateway_id?: 1 | 2 | 4
  modality: 'ONLINE' | 'PHYSICAL' | 'TAP_PHONE'
  interest: 'CLIENT' | 'ESTABLISHMENT'
  antifraud_type?: 'THREEDS' | 'IDPAY'
}

export type SimulateInstallment = {
  total: number       // centavos que o estabelecimento recebe
  installment: number // centavos por parcela
}

export type SimulateTransactionResponse = {
  amount: number
  simulation: {
    credit: Record<string, SimulateInstallment>  // "1x", "2x", ...
    debit?: number
    pix?: number
  }
}

export const FLAG_LABELS: Record<number, string> = {
  1: 'MASTERCARD',
  2: 'VISA',
  3: 'ELO',
  4: 'AMERICAN EXPRESS',
  5: 'HIPERCARD',
  6: 'OUTROS',
  8: 'BACEN (PIX)',
}

export const MODALITY_LABELS: Record<string, string> = {
  ONLINE: 'Online',
  PHYSICAL: 'Presencial',
  TAP_PHONE: 'Tap on Phone',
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
