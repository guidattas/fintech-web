'use client'

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts'
import { TransactionsTable } from '@/components/dashboard/transactions-table'
import { transactionsApi } from '@/lib/api'
import { formatCurrency, formatDate } from '@/lib/format'
import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'

export default function TransactionsPage() {
  const { data: transactions = [], isLoading } = useQuery({
    queryKey: ['transactions'],
    queryFn: () => transactionsApi.list().then((r) => r.data),
  })

  const chartData = useMemo(() => {
    return transactions
      .slice(-10)
      .map((tx) => ({
        date: formatDate(tx.createdAt),
        amount: tx.type === 'PIX_IN' || tx.type === 'CREDIT' || tx.type === 'REFUND' ? tx.amount : -tx.amount,
      }))
  }, [transactions])

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Transações</h1>
        <p className="text-slate-400">Histórico completo e gráfico de movimentações</p>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Últimos lançamentos</p>
            <h2 className="text-xl font-semibold text-white">Fluxo de caixa</h2>
          </div>
          <p className="text-sm text-slate-400">Últimos 10 registros</p>
        </div>

        <div className="h-72">
          {isLoading ? (
            <div className="h-full animate-pulse rounded-3xl bg-slate-800" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip
                  formatter={(value) =>
                    typeof value === 'number' ? formatCurrency(value) : ''
                  }
                  labelStyle={{ color: '#e2e8f0' }}
                  contentStyle={{ background: '#0f172a', borderColor: '#334155' }}
                />
                <Line type="monotone" dataKey="amount" stroke="#14b8a6" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
        <h2 className="mb-4 text-lg font-semibold text-white">Todas as transações</h2>
        <TransactionsTable transactions={transactions} compact={false} />
      </div>
    </div>
  )
}
