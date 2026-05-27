'use client'

import { TransactionsTable } from '@/components/dashboard/transactions-table'
import { transactionsApi } from '@/lib/api'
import { useQuery } from '@tanstack/react-query'

export default function ExtratoPage() {
  const { data: transactions = [], isLoading, refetch } = useQuery({
    queryKey: ['transactions'],
    queryFn: () => transactionsApi.list().then((r) => r.data),
  })

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Extrato</h1>
          <p className="text-slate-400">Histórico completo de transações</p>
        </div>
        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800"
        >
          Atualizar
        </button>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
        {isLoading ? (
          <div className="h-48 animate-pulse rounded-lg bg-slate-800" />
        ) : (
          <TransactionsTable transactions={transactions} />
        )}
      </div>
    </div>
  )
}
