'use client'

import { useEffect, useState } from 'react'
import { establishmentsApi, walletApi } from '@/lib/api'
import { MOVIBANK_COLORS } from '@/lib/movibank-colors'
import { SalesMethodBadges } from './sales-method-badges'
import type { EstablishmentSummary, WalletBalance } from '@/lib/types'

export function FinancialSidebar() {
  const [establishment, setEstablishment] = useState<EstablishmentSummary | null>(null)
  const [wallet, setWallet] = useState<WalletBalance | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadData = async () => {
      try {
        // Fetch establishment
        const estResponse = await establishmentsApi.list({ limit: 1 })
        if (estResponse.data.data && estResponse.data.data.length > 0) {
          setEstablishment(estResponse.data.data[0])
        }

        // Fetch wallet/balance
        const walletResponse = await walletApi.balance()
        setWallet(walletResponse.data)
      } catch (err) {
        console.error('Erro ao carregar dados:', err)
        setError('Não foi possível carregar os dados')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <aside
        className="hidden lg:flex flex-col w-80 p-6 overflow-y-auto"
        style={{
          borderLeft: `1px solid ${MOVIBANK_COLORS.border.light}`,
          backgroundColor: MOVIBANK_COLORS.bg.white,
        }}
      >
        <div className="flex items-center justify-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2" style={{ borderColor: MOVIBANK_COLORS.primary.yellow }} />
        </div>
      </aside>
    )
  }

  if (error || !establishment) {
    return (
      <aside
        className="hidden lg:flex flex-col w-80 p-6 overflow-y-auto"
        style={{
          borderLeft: `1px solid ${MOVIBANK_COLORS.border.light}`,
          backgroundColor: MOVIBANK_COLORS.bg.white,
        }}
      >
        <div className="text-center" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
          {error || 'Nenhum estabelecimento encontrado'}
        </div>
      </aside>
    )
  }

  const balance = wallet?.saldo || wallet?.balance || 0
  const totalBalance = wallet?.totalBalance ?? balance
  const blockedBalance = wallet?.blockedBalance ?? 0
  const fmt = (v: number) =>
    `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  const statusColor = establishment.status === 'ENABLED' ? MOVIBANK_COLORS.status.enabled : MOVIBANK_COLORS.status.error

  return (
    <aside
      className="hidden lg:flex flex-col w-80 p-6 overflow-y-auto"
      style={{
        borderLeft: `1px solid ${MOVIBANK_COLORS.border.light}`,
        backgroundColor: MOVIBANK_COLORS.bg.white,
      }}
    >
      <div className="space-y-6">
        {/* Establishment Info */}
        <div>
          <h3
            className="text-xs uppercase tracking-wide font-semibold mb-3"
            style={{ color: MOVIBANK_COLORS.text.tertiary }}
          >
            Estabelecimento
          </h3>
          <p className="font-semibold" style={{ color: MOVIBANK_COLORS.text.primary }}>
            {establishment.brandName}
          </p>
          <p className="text-xs mt-1" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
            {establishment.email}
          </p>
        </div>

        {/* Status */}
        <div style={{ borderTop: `1px solid ${MOVIBANK_COLORS.border.light}`, paddingTop: '24px' }}>
          <h3
            className="text-xs uppercase tracking-wide font-semibold mb-3"
            style={{ color: MOVIBANK_COLORS.text.tertiary }}
          >
            Status
          </h3>
          <span
            className="inline-block px-3 py-1.5 text-xs font-semibold rounded-lg"
            style={{
              backgroundColor: `${statusColor}20`,
              color: statusColor,
            }}
          >
            {establishment.status === 'ENABLED' ? 'HABILITADO' : 'DESABILITADO'}
          </span>
        </div>

        {/* Balance Info — Banking / Conta Digital (Paytime) */}
        <div style={{ borderTop: `1px solid ${MOVIBANK_COLORS.border.light}`, paddingTop: '24px' }}>
          <div className="mb-4">
            <p className="text-xs mb-1" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
              Saldo disponível
            </p>
            <p className="text-3xl font-bold" style={{ color: MOVIBANK_COLORS.primary.yellow }}>
              {fmt(balance)}
            </p>
          </div>

          <div className="flex items-center justify-between py-1">
            <span className="text-xs" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
              Saldo total
            </span>
            <span className="text-sm font-medium" style={{ color: MOVIBANK_COLORS.text.primary }}>
              {fmt(totalBalance)}
            </span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-xs" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
              Saldo bloqueado
            </span>
            <span className="text-sm font-medium" style={{ color: MOVIBANK_COLORS.text.primary }}>
              {fmt(blockedBalance)}
            </span>
          </div>
        </div>

        {/* Add Balance Button */}
        <button
          className="w-full py-3 px-4 font-semibold rounded-lg transition-all duration-300 hover:shadow-lg"
          style={{
            backgroundColor: MOVIBANK_COLORS.primary.yellow,
            color: MOVIBANK_COLORS.text.primary,
          }}
        >
          Adicionar saldo
        </button>

        {/* Sales Methods */}
        <div style={{ borderTop: `1px solid ${MOVIBANK_COLORS.border.light}`, paddingTop: '24px' }}>
          <h3
            className="text-xs uppercase tracking-wide font-semibold mb-3"
            style={{ color: MOVIBANK_COLORS.text.tertiary }}
          >
            Métodos de Venda
          </h3>
          <SalesMethodBadges />
        </div>
      </div>
    </aside>
  )
}
