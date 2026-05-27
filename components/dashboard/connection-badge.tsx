'use client'

import { useRealtime } from '@/components/realtime-provider'

export function ConnectionBadge() {
  const { connected } = useRealtime()

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        connected
          ? 'bg-emerald-500/15 text-emerald-400'
          : 'bg-slate-700/50 text-slate-500'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          connected ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'
        }`}
      />
      {connected ? 'Ao vivo' : 'Offline'}
    </span>
  )
}
