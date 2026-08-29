'use client'

import { useState } from 'react'
import { transactionsApi } from '@/lib/api'
import { MOVIBANK_COLORS } from '@/lib/movibank-colors'
import type { SimulateTransactionResponse } from '@/lib/types'

const FLAG_OPTIONS = [
  { value: 1, label: 'Mastercard' },
  { value: 2, label: 'Visa' },
  { value: 3, label: 'Elo' },
  { value: 4, label: 'American Express' },
  { value: 5, label: 'Hipercard' },
  { value: 6, label: 'Outros' },
  { value: 8, label: 'BACEN (PIX)' },
] as const

const MODALITY_OPTIONS = [
  { value: 'ONLINE', label: 'Online (API/Link)' },
  { value: 'PHYSICAL', label: 'Presencial (POS)' },
  { value: 'TAP_PHONE', label: 'Tap on Phone' },
] as const

const INTEREST_OPTIONS = [
  { value: 'CLIENT', label: 'Cliente paga as taxas' },
  { value: 'ESTABLISHMENT', label: 'Estabelecimento absorve as taxas' },
] as const

function formatCurrency(centavos: number) {
  return (centavos / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

function formatPercent(original: number, net: number) {
  const fee = ((original - net) / original) * 100
  return fee.toFixed(2) + '%'
}

export default function SimulacaoPage() {
  const [amount, setAmount] = useState('')
  const [flagId, setFlagId] = useState<number>(1)
  const [modality, setModality] = useState<'ONLINE' | 'PHYSICAL' | 'TAP_PHONE'>('ONLINE')
  const [interest, setInterest] = useState<'CLIENT' | 'ESTABLISHMENT'>('CLIENT')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<SimulateTransactionResponse | null>(null)
  const [error, setError] = useState('')

  const amountCentavos = Math.round(parseFloat(amount.replace(',', '.')) * 100) || 0

  async function handleSimulate() {
    if (amountCentavos < 500) {
      setError('Valor mínimo é R$ 5,00')
      return
    }
    setError('')
    setLoading(true)
    try {
      const res = await transactionsApi.simulate({
        amount: amountCentavos,
        flag_id: flagId as any,
        modality,
        interest,
      })
      setResult(res.data)
    } catch (e: any) {
      setError(e?.response?.data?.message ?? 'Erro ao simular transação')
    } finally {
      setLoading(false)
    }
  }

  const labelStyle = { color: MOVIBANK_COLORS.text.tertiary, fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' as const, letterSpacing: '0.05em' }
  const inputStyle = {
    backgroundColor: MOVIBANK_COLORS.bg.medium,
    border: `1px solid ${MOVIBANK_COLORS.border.medium}`,
    borderRadius: '0.5rem',
    color: MOVIBANK_COLORS.text.primary,
    padding: '0.625rem 0.875rem',
    width: '100%',
    fontSize: '0.875rem',
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold" style={{ color: MOVIBANK_COLORS.text.primary }}>
          Simulação de Transação
        </h1>
        <p style={{ color: MOVIBANK_COLORS.text.tertiary }}>
          Calcule taxas e valores líquidos da operação
        </p>
      </div>

      {/* Form */}
      <div
        className="rounded-xl p-6 space-y-5"
        style={{ backgroundColor: MOVIBANK_COLORS.bg.dark, border: `1px solid ${MOVIBANK_COLORS.border.dark}` }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Valor */}
          <div className="space-y-1.5">
            <label style={labelStyle}>Valor (R$)</label>
            <input
              type="number"
              placeholder="0,00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={inputStyle}
              min="5"
              step="0.01"
            />
          </div>

          {/* Bandeira */}
          <div className="space-y-1.5">
            <label style={labelStyle}>Bandeira do Cartão</label>
            <select
              value={flagId}
              onChange={(e) => setFlagId(Number(e.target.value))}
              style={inputStyle}
            >
              {FLAG_OPTIONS.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>

          {/* Modalidade */}
          <div className="space-y-1.5">
            <label style={labelStyle}>Modalidade</label>
            <select
              value={modality}
              onChange={(e) => setModality(e.target.value as any)}
              style={inputStyle}
            >
              {MODALITY_OPTIONS.map((m) => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </select>
          </div>

          {/* Juros */}
          <div className="space-y-1.5">
            <label style={labelStyle}>Quem paga as taxas?</label>
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value as any)}
              style={inputStyle}
            >
              {INTEREST_OPTIONS.map((i) => (
                <option key={i.value} value={i.value}>{i.label}</option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <p className="text-sm" style={{ color: MOVIBANK_COLORS.status.error }}>{error}</p>
        )}

        <button
          type="button"
          onClick={handleSimulate}
          disabled={loading || !amount}
          className="w-full rounded-lg py-3 font-semibold transition-all duration-200 disabled:opacity-50"
          style={{ backgroundColor: MOVIBANK_COLORS.primary.yellow, color: '#000' }}
        >
          {loading ? 'Calculando...' : 'Simular'}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="space-y-4">
          {/* PIX e Débito */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {result.simulation.pix != null && (
              <div
                className="rounded-xl p-5 space-y-1"
                style={{ backgroundColor: MOVIBANK_COLORS.bg.dark, border: `1px solid ${MOVIBANK_COLORS.border.dark}` }}
              >
                <p style={labelStyle}>PIX — Valor líquido</p>
                <p className="text-2xl font-bold" style={{ color: MOVIBANK_COLORS.primary.yellow }}>
                  {formatCurrency(result.simulation.pix)}
                </p>
                <p className="text-xs" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
                  Taxa: {formatPercent(result.amount, result.simulation.pix)} ({formatCurrency(result.amount - result.simulation.pix)})
                </p>
              </div>
            )}
            {result.simulation.debit != null && (
              <div
                className="rounded-xl p-5 space-y-1"
                style={{ backgroundColor: MOVIBANK_COLORS.bg.dark, border: `1px solid ${MOVIBANK_COLORS.border.dark}` }}
              >
                <p style={labelStyle}>Débito — Valor líquido</p>
                <p className="text-2xl font-bold" style={{ color: MOVIBANK_COLORS.status.info }}>
                  {formatCurrency(result.simulation.debit)}
                </p>
                <p className="text-xs" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
                  Taxa: {formatPercent(result.amount, result.simulation.debit)} ({formatCurrency(result.amount - result.simulation.debit)})
                </p>
              </div>
            )}
          </div>

          {/* Crédito parcelado */}
          {result.simulation.credit && Object.keys(result.simulation.credit).length > 0 && (
            <div
              className="rounded-xl overflow-hidden"
              style={{ backgroundColor: MOVIBANK_COLORS.bg.dark, border: `1px solid ${MOVIBANK_COLORS.border.dark}` }}
            >
              <div
                className="px-6 py-3"
                style={{ backgroundColor: MOVIBANK_COLORS.bg.medium, borderBottom: `1px solid ${MOVIBANK_COLORS.border.medium}` }}
              >
                <p className="text-sm font-semibold" style={{ color: MOVIBANK_COLORS.text.primary }}>
                  Crédito Parcelado — Valor bruto cobrado: {formatCurrency(result.amount)}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${MOVIBANK_COLORS.border.dark}` }}>
                      {['Parcelas', 'Valor por parcela (cliente)', 'Total cobrado', 'Líquido (EC recebe)', 'Taxa'].map((h) => (
                        <th key={h} className="py-2.5 px-4 text-left text-xs font-semibold uppercase tracking-wider"
                          style={{ color: MOVIBANK_COLORS.text.tertiary }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(result.simulation.credit).map(([installment, data]) => {
                      const n = parseInt(installment)
                      const totalCharged = data.installment * n
                      return (
                        <tr
                          key={installment}
                          className="transition-colors hover:bg-black/10"
                          style={{ borderBottom: `1px solid ${MOVIBANK_COLORS.border.dark}` }}
                        >
                          <td className="py-3 px-4">
                            <span className="text-sm font-bold" style={{ color: MOVIBANK_COLORS.primary.yellow }}>
                              {installment}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm" style={{ color: MOVIBANK_COLORS.text.primary }}>
                            {formatCurrency(data.installment)}
                          </td>
                          <td className="py-3 px-4 text-sm" style={{ color: MOVIBANK_COLORS.text.secondary }}>
                            {formatCurrency(totalCharged)}
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-sm font-semibold" style={{ color: MOVIBANK_COLORS.status.enabled }}>
                              {formatCurrency(data.total)}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-xs" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
                            {formatPercent(totalCharged, data.total)} ({formatCurrency(totalCharged - data.total)})
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
