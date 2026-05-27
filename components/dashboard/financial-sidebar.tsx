'use client'

import { useEffect, useState } from 'react'
import { getUser } from '@/lib/auth'
import { SalesMethodBadges } from './sales-method-badges'

export function FinancialSidebar() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    setUser(getUser())
  }, [])

  const establishment = user?.establishment

  if (!establishment) {
    return (
      <aside className="hidden lg:flex flex-col w-80 border-l border-gray-200 bg-gray-50 p-6">
        <div className="text-center text-gray-500">Carregando...</div>
      </aside>
    )
  }

  return (
    <aside className="hidden lg:flex flex-col w-80 border-l border-gray-200 bg-gray-50 p-6 overflow-y-auto">
      <div className="space-y-6">
        {/* Establishment Info */}
        <div>
          <h3 className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-3">
            Estabelecimento
          </h3>
          <p className="font-semibold text-gray-900">{establishment.brandName}</p>
          <p className="text-xs text-gray-600 mt-1">{establishment.email}</p>
        </div>

        {/* Banking Info */}
        {establishment.banking && (
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-3">
              Dados Bancários
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="text-xs">Banco: <span className="font-medium text-gray-900">{establishment.banking.institution}</span></p>
              <p className="text-xs">AG: <span className="font-medium text-gray-900">{establishment.banking.branch}</span></p>
              <p className="text-xs">C/C: <span className="font-medium text-gray-900">{establishment.banking.account}</span></p>
            </div>
          </div>
        )}

        {/* Status */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-3">
            Status
          </h3>
          <span className="inline-block px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded">
            HABILITADO
          </span>
        </div>

        {/* Balance Info */}
        <div className="border-t border-gray-200 pt-6 space-y-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Saldo disponível</p>
            <p className="text-2xl font-bold text-gray-900">R$ 1,78</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Lançamentos futuros</p>
            <p className="text-lg font-semibold text-gray-900">R$ 0,00</p>
          </div>
        </div>

        {/* Add Balance Button */}
        <button className="w-full py-2 px-4 bg-yellow-500 text-white font-medium rounded-lg hover:bg-yellow-600 transition-colors">
          Adicionar saldo
        </button>

        {/* Sales Methods */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-3">
            Métodos de Venda
          </h3>
          <SalesMethodBadges />
        </div>
      </div>
    </aside>
  )
}
