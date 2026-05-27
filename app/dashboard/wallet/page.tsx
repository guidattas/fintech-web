'use client'

import { BalanceCard } from '@/components/dashboard/balance-card'
import { walletApi, transactionsApi, userApi } from '@/lib/api'
import { formatCurrency, formatDate } from '@/lib/format'
import { useQuery } from '@tanstack/react-query'

export default function WalletPage() {
  const { data: me, isLoading: loadingMe } = useQuery({
    queryKey: ['me'],
    queryFn: () => userApi.me().then((r) => r.data),
  })

  const { data: wallet, isLoading: loadingWallet } = useQuery({
    queryKey: ['wallet'],
    queryFn: () => walletApi.balance().then((r) => r.data),
  })

  const { data: transactions = [], isLoading: loadingTx } = useQuery({
    queryKey: ['transactions'],
    queryFn: () => transactionsApi.list().then((r) => r.data),
  })

  const totalTransactions = transactions.length
  const totalReceived = transactions
    .filter((tx) => tx.type === 'PIX_IN' || tx.type === 'CREDIT' || tx.type === 'REFUND')
    .reduce((sum, tx) => sum + tx.amount, 0)
  const totalSent = transactions
    .filter((tx) => tx.type !== 'PIX_IN' && tx.type !== 'CREDIT' && tx.type !== 'REFUND')
    .reduce((sum, tx) => sum + tx.amount, 0)

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Carteira</h1>
        <p className="text-slate-400">Visão da sua conta e desempenho</p>
      </div>

      <BalanceCard
        saldo={wallet?.balance ?? me?.saldo ?? 0}
        nome={me?.nome}
        loading={loadingMe || loadingWallet}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
          <p className="text-sm text-slate-500">Saldo atual</p>
          <p className="mt-1 text-xl font-semibold text-emerald-400">
            {loadingWallet ? '—' : formatCurrency(wallet?.balance ?? 0)}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
          <p className="text-sm text-slate-500">Total recebido</p>
          <p className="mt-1 text-xl font-semibold text-white">
            {loadingTx ? '—' : formatCurrency(totalReceived)}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
          <p className="text-sm text-slate-500">Total enviado</p>
          <p className="mt-1 text-xl font-semibold text-white">
            {loadingTx ? '—' : formatCurrency(totalSent)}
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="text-sm font-semibold text-white">Detalhes da carteira</h2>
          <dl className="mt-4 space-y-3 text-sm text-slate-300">
            <div className="flex justify-between border-b border-slate-800/60 pb-3">
              <span>ID da carteira</span>
              <span className="font-medium text-white">{wallet?.id ?? '—'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-800/60 pb-3">
              <span>Usuário</span>
              <span className="font-medium text-white">{me?.nome ?? '—'}</span>
            </div>
            <div className="flex justify-between pt-3">
              <span>Última atualização</span>
              <span className="font-medium text-white">
                {wallet?.updatedAt ? formatDate(wallet.updatedAt) : '—'}
              </span>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="text-sm font-semibold text-white">Resumo do mês</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <div className="flex justify-between">
              <span>Movimentos</span>
              <span className="font-medium text-white">{loadingTx ? '—' : totalTransactions}</span>
            </div>
            <div className="flex justify-between">
              <span>Recebimentos</span>
              <span className="font-medium text-emerald-400">{loadingTx ? '—' : formatCurrency(totalReceived)}</span>
            </div>
            <div className="flex justify-between">
              <span>Saídas</span>
              <span className="font-medium text-red-400">{loadingTx ? '—' : formatCurrency(totalSent)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
