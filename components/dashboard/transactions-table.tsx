import type { Transaction } from '@/lib/types'
import { formatCurrency, formatDate, transactionLabel } from '@/lib/format'

type Props = {
  transactions: Transaction[]
  compact?: boolean
}

export function TransactionsTable({ transactions, compact }: Props) {
  if (transactions.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-[var(--text-tertiary)]">
        Nenhuma transação ainda.
      </p>
    )
  }

  const rows = compact ? transactions.slice(0, 5) : transactions

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-[var(--border-medium)] text-[var(--text-tertiary)]">
            <th className="pb-3 font-medium">Data</th>
            <th className="pb-3 font-medium">Tipo</th>
            <th className="pb-3 font-medium">Descrição</th>
            <th className="pb-3 text-right font-medium">Valor</th>
            <th className="pb-3 text-right font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((tx) => {
            const isCredit =
              tx.type === 'PIX_IN' ||
              tx.type === 'CREDIT' ||
              tx.type === 'REFUND'
            return (
              <tr
                key={tx.id}
                className="border-b border-[var(--border-medium)]/60 last:border-0 hover:bg-[var(--bg-medium)]/50 transition-colors"
              >
                <td className="py-3 text-[var(--text-secondary)]">
                  {formatDate(tx.createdAt)}
                </td>
                <td className="py-3 text-[var(--text-primary)]">
                  {transactionLabel(tx.type)}
                </td>
                <td className="py-3 text-[var(--text-secondary)]">
                  {tx.description ?? '—'}
                </td>
                <td
                  className={`py-3 text-right font-medium ${
                    isCredit ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {isCredit ? '+' : '-'}
                  {formatCurrency(tx.amount)}
                </td>
                <td className="py-3 text-right">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      tx.status === 'COMPLETED'
                        ? 'bg-green-500/15 text-green-400'
                        : 'bg-amber-500/15 text-amber-400'
                    }`}
                  >
                    {tx.status}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
