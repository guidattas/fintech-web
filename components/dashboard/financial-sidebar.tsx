'use client'

import { useQuery } from '@tanstack/react-query'

export function FinancialSidebar() {
  const { data: user } = useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      const res = await fetch('/api/auth/me')
      if (!res.ok) throw new Error('Failed to fetch user')
      return res.json()
    },
  })

  const establishment = user?.establishment

  if (!establishment) {
    return (
      <aside className="hidden lg:flex flex-col w-80 border-l border-[var(--border-medium)] bg-[var(--bg-dark)] p-6">
        <div className="text-center text-[var(--text-tertiary)]">Carregando...</div>
      </aside>
    )
  }

  return (
    <aside className="hidden lg:flex flex-col w-80 border-l border-[var(--border-medium)] bg-[var(--bg-dark)] p-6 overflow-y-auto">
      <div className="space-y-6">
        {/* Establishment Info */}
        <div>
          <h3 className="text-xs uppercase tracking-wide text-[var(--text-tertiary)] mb-2">
            Estabelecimento
          </h3>
          <div className="space-y-1">
            <p className="font-semibold text-white">{establishment.brandName}</p>
            <p className="text-xs text-[var(--text-tertiary)]">{establishment.cnpj}</p>
            <p className="text-xs text-[var(--text-tertiary)]">{establishment.email}</p>
          </div>
        </div>

        {/* Banking Info */}
        {establishment.banking && (
          <div>
            <h3 className="text-xs uppercase tracking-wide text-[var(--text-tertiary)] mb-2">
              Dados Bancários
            </h3>
            <div className="space-y-1 text-sm text-[var(--text-secondary)]">
              <p>Banco: {establishment.banking.institution}</p>
              <p>Agência: {establishment.banking.branch}</p>
              <p>Conta: {establishment.banking.account}</p>
            </div>
          </div>
        )}

        {/* Status */}
        <div>
          <h3 className="text-xs uppercase tracking-wide text-[var(--text-tertiary)] mb-2">
            Status
          </h3>
          <span
            className={`inline-block px-2.5 py-1 text-xs font-medium rounded ${
              establishment.status === 'ENABLED'
                ? 'bg-green-600/20 text-green-400'
                : 'bg-gray-600/20 text-gray-400'
            }`}
          >
            {establishment.status === 'ENABLED' ? 'Habilitado' : 'Desabilitado'}
          </span>
        </div>
      </div>
    </aside>
  )
}
