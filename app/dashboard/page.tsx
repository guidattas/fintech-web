'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  FiList,
  FiDollarSign,
  FiHome,
  FiLink2,
  FiZap,
  FiFileText,
} from 'react-icons/fi'
import { getToken, getUser } from '@/lib/auth'
import { walletApi } from '@/lib/api'
import { HeroBalance } from '@/components/dashboard/hero-balance'
import { QuickActions } from '@/components/dashboard/quick-actions'
import { MetricCardCompact } from '@/components/dashboard/metric-card-compact'
import { SalesChartCompact } from '@/components/dashboard/sales-chart-compact'
import { RecentMovements, type Movement } from '@/components/dashboard/recent-movements'
import type { WalletBalance } from '@/lib/types'

interface User {
  id: string
  email: string
  name?: string
}

const RECENT_MOVEMENTS_PLACEHOLDER: Movement[] = [
  {
    id: '1',
    kind: 'in',
    title: 'PIX recebido',
    subtitle: 'Maria S. · há 12 min',
    amount: 250,
    sign: '+',
  },
  {
    id: '2',
    kind: 'card',
    title: 'Venda cartão',
    subtitle: 'POS #4127 · há 1h',
    amount: 89.9,
    sign: '+',
  },
  {
    id: '3',
    kind: 'out',
    title: 'TED enviado',
    subtitle: 'Fornecedor X · 2h',
    amount: 1200,
    sign: '-',
  },
  {
    id: '4',
    kind: 'boleto',
    title: 'Boleto liquidado',
    subtitle: 'Ordem #8801 · ontem',
    amount: 435,
    sign: '+',
  },
]

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [wallet, setWallet] = useState<WalletBalance | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!getToken()) {
      router.push('/login')
      return
    }
    setUser(getUser<User>())
    walletApi
      .balance()
      .then((res) => setWallet(res.data))
      .catch((err) => console.error('Erro ao buscar saldo:', err))
      .finally(() => setLoading(false))
  }, [])

  const balance = wallet?.saldo ?? wallet?.balance ?? 0
  const blocked = wallet?.blockedBalance ?? 0
  const toRelease = Math.max(0, (wallet?.totalBalance ?? balance) - balance - blocked)

  const now = new Date()
  const greetingDate = now.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
  })
  const capitalized = greetingDate.charAt(0).toUpperCase() + greetingDate.slice(1)
  const firstName = (user?.name ?? user?.email ?? 'você').split(' ')[0].split('@')[0]

  const actions = [
    {
      icon: <FiList />,
      label: 'Histórico',
      onClick: () => router.push('/dashboard/transactions'),
    },
    {
      icon: <FiDollarSign />,
      label: 'Extrato',
      onClick: () => router.push('/dashboard/extrato'),
    },
    {
      icon: <FiHome />,
      label: 'Pagar conta',
      onClick: () => {},
    },
    {
      icon: <FiLink2 />,
      label: 'Link pagto',
      onClick: () => {},
    },
    {
      icon: <FiZap />,
      label: 'PIX',
      onClick: () => router.push('/dashboard/pix'),
      highlighted: true,
    },
    {
      icon: <FiFileText />,
      label: 'Boletos',
      onClick: () => {},
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      {/* Greeting */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-[13px] font-medium text-gray-500">{capitalized}</div>
          <h1 className="text-2xl lg:text-[26px] font-bold tracking-tight text-gray-900 mt-1">
            Olá, {firstName}
          </h1>
        </div>
      </div>

      <HeroBalance
        balance={balance}
        toRelease={toRelease}
        blocked={blocked}
        loading={loading}
      />

      <QuickActions actions={actions} />

      <section className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <MetricCardCompact
          label="Faturamento hoje"
          value="1.842,50"
          delta={{ value: '12%', direction: 'up' }}
          sparkline={{
            points: [25, 22, 24, 18, 20, 15, 17, 10, 12, 7, 9],
            color: 'green',
          }}
        />
        <MetricCardCompact
          label="Faturamento mensal"
          value="48.219,00"
          delta={{ value: '8%', direction: 'up' }}
          sparkline={{
            points: [22, 20, 17, 19, 14, 16, 11, 13, 8, 10, 6],
            color: 'yellow',
          }}
        />
        <MetricCardCompact
          label="Lançamentos futuros"
          value="7.430,00"
          action={{ label: 'Antecipar', onClick: () => {} }}
          bars={{ widths: [3, 2, 1], labels: '7d · 15d · 30d' }}
        />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-3">
        <SalesChartCompact />
        <RecentMovements items={RECENT_MOVEMENTS_PLACEHOLDER} />
      </section>
    </div>
  )
}
