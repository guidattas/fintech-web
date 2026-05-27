import { formatCurrency } from '@/lib/format'

type Props = {
  saldo: number
  nome?: string
  loading?: boolean
}

export function BalanceCard({ saldo, nome, loading }: Props) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--primary-yellow)] to-[var(--primary-yellow-dark)] p-8 text-[var(--bg-darkest)] shadow-xl shadow-black/30">
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
      <div className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-white/5" />
      <div className="relative">
        <p className="text-sm font-medium opacity-90">
          {nome ? `Olá, ${nome.split(' ')[0]}` : 'Saldo disponível'}
        </p>
        <p className="mt-1 text-xs opacity-75">Conta digital Movibank</p>
        {loading ? (
          <div className="mt-4 h-12 w-48 animate-pulse rounded-lg bg-white/20" />
        ) : (
          <p className="mt-4 text-4xl font-bold tracking-tight">
            {formatCurrency(saldo)}
          </p>
        )}
      </div>
    </div>
  )
}
