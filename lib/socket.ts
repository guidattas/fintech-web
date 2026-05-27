import { io, Socket } from 'socket.io-client'

export const RealtimeEvent = {
  BALANCE_UPDATED: 'balance_updated',
  PIX_RECEIVED: 'pix_received',
  NOTIFICATION: 'notification',
} as const

export type BalanceUpdatedPayload = {
  walletId: string
  saldo: number
  balance: number
}

export type PixReceivedPayload = {
  chargeId: string
  amount: number
  transactionId: string
  saldo: number
}

export type NotificationPayload = {
  type: 'success' | 'info' | 'warning'
  title: string
  message: string
}

let socket: Socket | null = null

export function getSocket(): Socket | null {
  return socket
}

export function connectSocket(token: string): Socket {
  if (socket?.connected) {
    return socket
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3002'

  socket = io(`${baseUrl}/realtime`, {
    auth: { token },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: 10,
  })

  return socket
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}
