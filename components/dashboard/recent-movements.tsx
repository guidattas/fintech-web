'use client'

import Link from 'next/link'
import { FiArrowDown, FiArrowUp, FiCreditCard } from 'react-icons/fi'

export type MovementKind = 'in' | 'out' | 'card' | 'boleto'

export interface Movement {
  id: string
  kind: MovementKind
  title: string
  subtitle: string
  amount: number
  sign: '+' | '-'
}

interface RecentMovementsProps {
  items: Movement[]
  seeAllHref?: string
  loading?: boolean
  emptyLabel?: string
}

const kindStyle: Record<
  MovementKind,
  { bg: string; text: string; icon: React.ReactNode }
> = {
  in: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    icon: <FiArrowDown size={14} />,
  },
  out: {
    bg: 'bg-red-50',
    text: 'text-red-500',
    icon: <FiArrowUp size={14} />,
  },
  card: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-700',
    icon: <FiCreditCard size={14} />,
  },
  boleto: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    icon: <FiArrowDown size={14} />,
  },
}

const fmt = (v: number) =>
  v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function RecentMovements({
  items,
  seeAllHref = '/dashboard/transactions',
  loading = false,
  emptyLabel = 'Nenhuma movimentação recente',
}: RecentMovementsProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 lg:p-6">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-900">Últimas movimentações</h3>
        <Link
          href={seeAllHref}
          className="text-xs font-semibold text-yellow-700 hover:text-yellow-800 transition-colors"
        >
          Ver todas
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-12 animate-pulse rounded-lg bg-gray-100" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="py-6 text-center text-sm text-gray-500">{emptyLabel}</div>
      ) : (
        <ul>
          {items.map((m, i) => {
            const style = kindStyle[m.kind]
            const amountColor =
              m.sign === '+'
                ? 'text-emerald-600'
                : m.kind === 'out'
                  ? 'text-gray-600'
                  : 'text-gray-900'
            return (
              <li
                key={m.id}
                className={`flex items-center gap-3 py-2.5 ${
                  i < items.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${style.bg} ${style.text}`}
                >
                  {style.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-semibold text-gray-900">
                    {m.title}
                  </div>
                  <div className="truncate text-[11px] text-gray-400">
                    {m.subtitle}
                  </div>
                </div>
                <div className={`text-[13px] font-bold ${amountColor}`}>
                  {m.sign} R$ {fmt(m.amount)}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
