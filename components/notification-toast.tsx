import type { NotificationPayload } from '@/lib/socket'
import { FiCheck, FiInfo, FiX } from 'react-icons/fi'

type Props = {
  notification: NotificationPayload
  onDismiss: () => void
}

const styles = {
  success: 'border-emerald-500/40 bg-emerald-950/90 text-emerald-100',
  info: 'border-slate-600 bg-slate-900/95 text-slate-100',
  warning: 'border-amber-500/40 bg-amber-950/90 text-amber-100',
}

export function NotificationToast({ notification, onDismiss }: Props) {
  const Icon = notification.type === 'success' ? FiCheck : FiInfo

  return (
    <div
      className={`flex w-80 items-start gap-3 rounded-xl border p-4 shadow-xl backdrop-blur ${styles[notification.type]}`}
      role="alert"
    >
      <Icon className="mt-0.5 shrink-0 text-lg" />
      <div className="min-w-0 flex-1">
        <p className="font-medium">{notification.title}</p>
        <p className="mt-0.5 text-sm opacity-90">{notification.message}</p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 opacity-60 hover:opacity-100"
        aria-label="Fechar"
      >
        <FiX />
      </button>
    </div>
  )
}
