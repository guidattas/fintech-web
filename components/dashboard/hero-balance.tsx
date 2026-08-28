'use client'

import { useState } from 'react'
import { FiEye, FiEyeOff, FiPlus, FiArrowUp, FiCreditCard } from 'react-icons/fi'

interface HeroBalanceProps {
  balance: number
  toRelease?: number
  blocked?: number
  bankName?: string
  bankCode?: string
  agency?: string
  account?: string
  loading?: boolean
  onAddBalance?: () => void
  onTransfer?: () => void
}

const fmt = (v: number) =>
  v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function HeroBalance({
  balance,
  toRelease = 0,
  blocked = 0,
  bankName = 'CELCOIN IP',
  bankCode = '509',
  agency = '0001',
  account = '42921657-5',
  loading = false,
  onAddBalance,
  onTransfer,
}: HeroBalanceProps) {
  const [hidden, setHidden] = useState(false)

  return (
    <section
      className="relative overflow-hidden rounded-2xl p-7 lg:p-8 text-white"
      style={{
        background:
          'linear-gradient(135deg, #111827 0%, #1F2937 100%)',
      }}
    >
      <div
        className="pointer-events-none absolute -top-16 -right-10 h-64 w-64"
        style={{
          background:
            'radial-gradient(circle, rgba(244,180,0,0.28) 0%, rgba(244,180,0,0) 65%)',
        }}
      />

      <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto_auto] gap-6 lg:gap-10 items-center">
        {/* Saldo */}
        <div>
          <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-yellow-300">
            <FiCreditCard size={14} />
            Saldo disponível
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-medium text-gray-400">R$</span>
            {loading ? (
              <span className="h-10 w-40 animate-pulse rounded-lg bg-gray-700" />
            ) : (
              <span className="text-4xl lg:text-5xl font-bold tracking-tight">
                {hidden ? '••••' : fmt(balance).split(',')[0]}
                {!hidden && (
                  <span className="text-gray-400 font-medium">
                    ,{fmt(balance).split(',')[1]}
                  </span>
                )}
              </span>
            )}
            <button
              onClick={() => setHidden((h) => !h)}
              className="ml-2 p-1 text-gray-400 hover:text-white transition-colors"
              aria-label={hidden ? 'Mostrar saldo' : 'Ocultar saldo'}
            >
              {hidden ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-5 text-xs text-gray-400">
            <div>
              <span className="text-gray-500">A liberar</span>{' '}
              <span className="text-gray-200 font-semibold">R$ {fmt(toRelease)}</span>
            </div>
            <div>
              <span className="text-gray-500">Bloqueado</span>{' '}
              <span className="text-gray-200 font-semibold">R$ {fmt(blocked)}</span>
            </div>
          </div>
        </div>

        {/* Conta */}
        <div className="text-left lg:text-right lg:pr-2 border-t border-white/10 pt-4 lg:border-0 lg:pt-0">
          <div className="mb-1.5 text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
            Conta digital
          </div>
          <div className="text-sm text-gray-300 font-mono leading-relaxed">
            {bankCode} · {bankName}
            <br />
            Ag <b className="text-white">{agency}</b> · CC{' '}
            <b className="text-white">{account}</b>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex gap-2.5">
          <button
            onClick={onAddBalance}
            className="flex flex-col items-center gap-1.5 min-w-[92px] rounded-xl bg-yellow-400 px-4 py-3.5 text-xs font-bold text-gray-900 hover:bg-yellow-300 transition-colors"
          >
            <FiPlus size={20} strokeWidth={2.5} />
            Adicionar saldo
          </button>
          <button
            onClick={onTransfer}
            className="flex flex-col items-center gap-1.5 min-w-[92px] rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
          >
            <FiArrowUp size={20} />
            Transferir
          </button>
        </div>
      </div>
    </section>
  )
}
