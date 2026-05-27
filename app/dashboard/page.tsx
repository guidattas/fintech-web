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
import { ActionCard } from '@/components/dashboard/action-card'
import { MetricCard } from '@/components/dashboard/metric-card'
import { SalesChart } from '@/components/dashboard/sales-chart'
import type { WalletBalance } from '@/lib/types'

interface User {
  id: string
  email: string
  name?: string
}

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
      .then((res) => {
        setWallet(res.data)
      })
      .catch((err) => {
        console.error('Erro ao buscar saldo:', err)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-500"></div>
      </div>
    )
  }

  const actionCards = [
    {
      icon: <FiList />,
      title: 'Histórico de transações',
      description: 'Ver todas as transações',
      onClick: () => router.push('/dashboard/transactions'),
    },
    {
      icon: <FiDollarSign />,
      title: 'Extrato',
      description: 'Extrato da conta',
      onClick: () => router.push('/dashboard/extrato'),
    },
    {
      icon: <FiHome />,
      title: 'Pagar conta',
      description: 'Realizar pagamento',
      onClick: () => {},
    },
    {
      icon: <FiLink2 />,
      title: 'Link de pagamento',
      description: 'Gerar link',
      onClick: () => {},
    },
    {
      icon: <FiZap />,
      title: 'PIX',
      description: 'Operações PIX',
      onClick: () => router.push('/dashboard/pix'),
    },
    {
      icon: <FiFileText />,
      title: 'Emissão de boletos',
      description: 'Emitir boleto',
      onClick: () => {},
    },
  ]

  return (
    <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Meus Estabelecimentos</h1>
        <p className="text-gray-600">Olá, {user?.name || user?.email}</p>
      </div>

      {/* Action Cards - Grid 3 columns */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {actionCards.map((card, idx) => (
          <ActionCard key={idx} {...card} />
        ))}
      </div>

      {/* Metric Cards - Grid 2x2 */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <MetricCard
          label="Faturamento Hoje"
          value="0,00"
          unit="R$"
          badge={{ text: '+0%', color: 'neutral' }}
          subtitle="Desde ontem"
        />
        <MetricCard
          label="Faturamento Mensal"
          value="0,00"
          unit="R$"
          badge={{ text: '+0%', color: 'neutral' }}
          subtitle="Desde mês passado"
        />
        <MetricCard
          label="Saldo disponível"
          value={wallet ? wallet.saldo.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0,00'}
          unit="R$"
          subtitle="Extrato"
          loading={loading}
        />
        <MetricCard
          label="Lançamentos futuros"
          value="0,00"
          unit="R$"
          subtitle="Antecipe agora"
        />
      </div>

      {/* Sales Chart */}
      <div className="mt-8">
        <SalesChart />
      </div>
    </main>
  )
}
