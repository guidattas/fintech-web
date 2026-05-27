'use client'

import { getToken } from '@/lib/auth'
import {
  BalanceUpdatedPayload,
  connectSocket,
  disconnectSocket,
  NotificationPayload,
  PixReceivedPayload,
  RealtimeEvent,
} from '@/lib/socket'
import { useQueryClient } from '@tanstack/react-query'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'
import { NotificationToast } from './notification-toast'

type NotificationItem = NotificationPayload & { id: string }

type RealtimeContextValue = {
  connected: boolean
  notifications: NotificationItem[]
  dismissNotification: (id: string) => void
}

const RealtimeContext = createContext<RealtimeContextValue>({
  connected: false,
  notifications: [],
  dismissNotification: () => {},
})

export function useRealtime() {
  return useContext(RealtimeContext)
}

export function RealtimeProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient()
  const [connected, setConnected] = useState(false)
  const [notifications, setNotifications] = useState<NotificationItem[]>([])

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }, [])

  const pushNotification = useCallback((payload: NotificationPayload) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`
    setNotifications((prev) => [...prev, { ...payload, id }])
    setTimeout(() => dismissNotification(id), 6000)
  }, [dismissNotification])

  useEffect(() => {
    const token = getToken()
    if (!token) return

    const socket = connectSocket(token)

    const onConnect = () => setConnected(true)
    const onDisconnect = () => setConnected(false)

    const onBalance = (_payload: BalanceUpdatedPayload) => {
      queryClient.invalidateQueries({ queryKey: ['me'] })
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
    }

    const onPix = (payload: PixReceivedPayload) => {
      queryClient.invalidateQueries({ queryKey: ['me'] })
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      pushNotification({
        type: 'success',
        title: 'PIX recebido',
        message: `Saldo atualizado: R$ ${payload.saldo.toFixed(2)}`,
      })
    }

    const onNotification = (payload: NotificationPayload) => {
      pushNotification(payload)
    }

    socket.on('connect', onConnect)
    socket.on('disconnect', onDisconnect)
    socket.on(RealtimeEvent.BALANCE_UPDATED, onBalance)
    socket.on(RealtimeEvent.PIX_RECEIVED, onPix)
    socket.on(RealtimeEvent.NOTIFICATION, onNotification)

    if (socket.connected) setConnected(true)

    return () => {
      socket.off('connect', onConnect)
      socket.off('disconnect', onDisconnect)
      socket.off(RealtimeEvent.BALANCE_UPDATED, onBalance)
      socket.off(RealtimeEvent.PIX_RECEIVED, onPix)
      socket.off(RealtimeEvent.NOTIFICATION, onNotification)
      disconnectSocket()
      setConnected(false)
    }
  }, [queryClient, pushNotification])

  return (
    <RealtimeContext.Provider
      value={{ connected, notifications, dismissNotification }}
    >
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {notifications.map((n) => (
          <NotificationToast
            key={n.id}
            notification={n}
            onDismiss={() => dismissNotification(n.id)}
          />
        ))}
      </div>
    </RealtimeContext.Provider>
  )
}
