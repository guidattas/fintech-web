'use client'

import { useState } from 'react'
import { walletApi } from '@/lib/api'
import { MOVIBANK_COLORS } from '@/lib/movibank-colors'
import { useQuery } from '@tanstack/react-query'
import type { ExtractEntry } from '@/lib/types'

const PER_PAGE = 20

const TYPE_LABELS: Record<string, string> = {
  PIX: 'PIX',
  TED: 'TED',
  FEES: 'Taxas',
  BILLET: 'Boleto',
  P2P: 'Transferência P2P',
}

const MODALITY_LABELS: Record<string, string> = {
  IN: 'Entrada',
  OUT: 'Saída',
}

function formatCurrency(value: number) {
  return `R$ ${Math.abs(value).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function ModalityBadge({ modality }: { modality: string }) {
  const isIn = modality === 'IN'
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md"
      style={{
        backgroundColor: isIn
          ? `${MOVIBANK_COLORS.status.enabled}20`
          : `${MOVIBANK_COLORS.status.error}20`,
        color: isIn
          ? MOVIBANK_COLORS.status.enabled
          : MOVIBANK_COLORS.status.error,
      }}
    >
      {isIn ? '↓' : '↑'} {MODALITY_LABELS[modality] ?? modality}
    </span>
  )
}

function TypeBadge({ type }: { type: string }) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-md"
      style={{
        backgroundColor: `${MOVIBANK_COLORS.primary.yellow}15`,
        color: MOVIBANK_COLORS.primary.yellow,
      }}
    >
      {TYPE_LABELS[type] ?? type}
    </span>
  )
}

function StatusDot({ status }: { status: string }) {
  const normalized = (status ?? '').toLowerCase()
  let color = MOVIBANK_COLORS.text.tertiary
  if (['paid', 'completed', 'approved', 'confirmed'].includes(normalized)) {
    color = MOVIBANK_COLORS.status.enabled
  } else if (['failed', 'rejected', 'cancelled', 'canceled'].includes(normalized)) {
    color = MOVIBANK_COLORS.status.error
  } else if (['pending', 'processing'].includes(normalized)) {
    color = MOVIBANK_COLORS.status.pending
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-xs">
      <span
        className="w-2 h-2 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span style={{ color: MOVIBANK_COLORS.text.secondary }}>
        {status}
      </span>
    </span>
  )
}

function ExtractRow({ entry }: { entry: ExtractEntry }) {
  const isIn = entry.modality === 'IN'
  const amountColor = isIn
    ? MOVIBANK_COLORS.status.enabled
    : MOVIBANK_COLORS.status.error

  return (
    <tr
      className="transition-colors duration-150"
      style={{ borderBottom: `1px solid ${MOVIBANK_COLORS.border.dark}` }}
    >
      <td className="py-4 px-4">
        <span className="text-sm" style={{ color: MOVIBANK_COLORS.text.secondary }}>
          {entry.createdAt ? formatDate(entry.createdAt) : '—'}
        </span>
      </td>
      <td className="py-4 px-4">
        <TypeBadge type={entry.type} />
      </td>
      <td className="py-4 px-4">
        <ModalityBadge modality={entry.modality} />
      </td>
      <td className="py-4 px-4">
        <span className="text-sm" style={{ color: MOVIBANK_COLORS.text.primary }}>
          {entry.description || '—'}
        </span>
      </td>
      <td className="py-4 px-4 text-right">
        <span className="text-sm font-semibold" style={{ color: amountColor }}>
          {isIn ? '+' : '-'} {formatCurrency(entry.amount)}
        </span>
      </td>
      <td className="py-4 px-4 text-right">
        <span className="text-xs" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
          {entry.currentBalance != null ? formatCurrency(entry.currentBalance) : '—'}
        </span>
      </td>
      <td className="py-4 px-4 text-center">
        <StatusDot status={entry.status} />
      </td>
    </tr>
  )
}

export default function ExtratoPage() {
  const [page, setPage] = useState(1)

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['extract', page],
    queryFn: () =>
      walletApi.extract({ page, perPage: PER_PAGE }).then((r) => r.data),
  })

  const entries = data?.data ?? []
  const total = data?.total ?? 0
  const lastPage = data?.lastPage ?? 1

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: MOVIBANK_COLORS.text.primary }}
          >
            Extrato Bancário
          </h1>
          <p style={{ color: MOVIBANK_COLORS.text.tertiary }}>
            Conta Digital — movimentações via Paytime
          </p>
        </div>
        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 hover:shadow-md"
          style={{
            border: `1px solid ${MOVIBANK_COLORS.border.medium}`,
            color: MOVIBANK_COLORS.text.secondary,
            backgroundColor: MOVIBANK_COLORS.bg.dark,
          }}
        >
          Atualizar
        </button>
      </div>

      {/* Tabela */}
      <div
        className="rounded-xl overflow-hidden"
        style={{
          backgroundColor: MOVIBANK_COLORS.bg.dark,
          border: `1px solid ${MOVIBANK_COLORS.border.dark}`,
        }}
      >
        {isLoading ? (
          <div className="p-8 space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-12 rounded-lg animate-pulse"
                style={{ backgroundColor: MOVIBANK_COLORS.bg.medium }}
              />
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div className="p-12 text-center">
            <p
              className="text-lg font-medium"
              style={{ color: MOVIBANK_COLORS.text.tertiary }}
            >
              Nenhuma movimentação encontrada
            </p>
            <p
              className="text-sm mt-2"
              style={{ color: MOVIBANK_COLORS.text.disabled }}
            >
              As movimentações bancárias aparecerão aqui quando houver transações
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr
                    style={{
                      borderBottom: `1px solid ${MOVIBANK_COLORS.border.medium}`,
                      backgroundColor: MOVIBANK_COLORS.bg.medium,
                    }}
                  >
                    {['Data', 'Tipo', 'Modalidade', 'Descrição', 'Valor', 'Saldo', 'Status'].map(
                      (header, idx) => (
                        <th
                          key={header}
                          className={`py-3 px-4 text-xs font-semibold uppercase tracking-wider ${
                            idx === 4 || idx === 5 ? 'text-right' : idx === 6 ? 'text-center' : 'text-left'
                          }`}
                          style={{ color: MOVIBANK_COLORS.text.tertiary }}
                        >
                          {header}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry) => (
                    <ExtractRow key={entry.id} entry={entry} />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paginação */}
            {lastPage > 1 && (
              <div
                className="flex items-center justify-between px-6 py-4"
                style={{
                  borderTop: `1px solid ${MOVIBANK_COLORS.border.dark}`,
                }}
              >
                <span
                  className="text-sm"
                  style={{ color: MOVIBANK_COLORS.text.tertiary }}
                >
                  {total} movimentação{total !== 1 ? 'ões' : ''} — Página {page} de{' '}
                  {lastPage}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="rounded-lg px-3 py-1.5 text-sm font-medium transition-all disabled:opacity-40"
                    style={{
                      border: `1px solid ${MOVIBANK_COLORS.border.medium}`,
                      color: MOVIBANK_COLORS.text.secondary,
                      backgroundColor: MOVIBANK_COLORS.bg.dark,
                    }}
                  >
                    Anterior
                  </button>
                  <button
                    type="button"
                    disabled={page >= lastPage}
                    onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
                    className="rounded-lg px-3 py-1.5 text-sm font-medium transition-all disabled:opacity-40"
                    style={{
                      border: `1px solid ${MOVIBANK_COLORS.border.medium}`,
                      color: MOVIBANK_COLORS.text.secondary,
                      backgroundColor: MOVIBANK_COLORS.bg.dark,
                    }}
                  >
                    Próxima
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
