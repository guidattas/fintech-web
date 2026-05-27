'use client'

import { useState } from 'react'
import Link from 'next/link'
import { walletApi } from '@/lib/api'
import { MOVIBANK_COLORS } from '@/lib/movibank-colors'
import { useQuery } from '@tanstack/react-query'
import type { TransferEntry, TransferParty } from '@/lib/types'

const PER_PAGE = 20

const TYPE_LABELS: Record<string, string> = {
  PIX: 'PIX',
  TED: 'TED',
  P2P: 'P2P',
  WITHDRAW: 'Saque',
}

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  PAID: { label: 'Pago', color: MOVIBANK_COLORS.status.enabled },
  COMPLETED: { label: 'Concluído', color: MOVIBANK_COLORS.status.enabled },
  PENDING: { label: 'Pendente', color: MOVIBANK_COLORS.status.pending },
  PROCESSING: { label: 'Processando', color: MOVIBANK_COLORS.status.pending },
  CREATED: { label: 'Criado', color: MOVIBANK_COLORS.text.tertiary },
  FAILED: { label: 'Falhou', color: MOVIBANK_COLORS.status.error },
  REFUNDED: { label: 'Estornado', color: MOVIBANK_COLORS.status.info },
  CANCELED: { label: 'Cancelado', color: MOVIBANK_COLORS.status.disabled },
  CANCELLED: { label: 'Cancelado', color: MOVIBANK_COLORS.status.disabled },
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

function partyLabel(party: TransferParty | null): string {
  if (!party) return '—'
  return party.name || party.document || party.accountNumber || '—'
}

function TypeBadge({ type }: { type: string }) {
  const colors: Record<string, string> = {
    PIX: MOVIBANK_COLORS.primary.yellow,
    TED: MOVIBANK_COLORS.status.info,
    P2P: MOVIBANK_COLORS.status.enabled,
    WITHDRAW: MOVIBANK_COLORS.status.error,
  }
  const color = colors[type] ?? MOVIBANK_COLORS.text.tertiary

  return (
    <span
      className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-md"
      style={{
        backgroundColor: `${color}20`,
        color,
      }}
    >
      {TYPE_LABELS[type] ?? type}
    </span>
  )
}

function MethodBadge({ method }: { method: string }) {
  const isIn = method === 'IN'
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md"
      style={{
        backgroundColor: isIn
          ? `${MOVIBANK_COLORS.status.enabled}20`
          : `${MOVIBANK_COLORS.status.error}20`,
        color: isIn ? MOVIBANK_COLORS.status.enabled : MOVIBANK_COLORS.status.error,
      }}
    >
      {isIn ? '↓' : '↑'} {isIn ? 'Recebida' : 'Enviada'}
    </span>
  )
}

function StatusBadge({ status }: { status: string }) {
  const info = STATUS_MAP[status.toUpperCase()] ?? {
    label: status,
    color: MOVIBANK_COLORS.text.tertiary,
  }
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-medium"
    >
      <span
        className="w-2 h-2 rounded-full"
        style={{ backgroundColor: info.color }}
      />
      <span style={{ color: MOVIBANK_COLORS.text.secondary }}>{info.label}</span>
    </span>
  )
}

function TransferRow({ entry }: { entry: TransferEntry }) {
  const isIn = entry.method === 'IN'
  const amountColor = isIn ? MOVIBANK_COLORS.status.enabled : MOVIBANK_COLORS.status.error

  return (
    <tr
      className="transition-colors duration-150 hover:bg-black/10"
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
        <MethodBadge method={entry.method} />
      </td>
      <td className="py-4 px-4">
        <div>
          <p className="text-sm" style={{ color: MOVIBANK_COLORS.text.primary }}>
            {isIn ? partyLabel(entry.payer) : partyLabel(entry.recipient)}
          </p>
          {entry.description && (
            <p className="text-xs mt-0.5" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
              {entry.description}
            </p>
          )}
          {entry.pixKey && (
            <p className="text-xs mt-0.5 font-mono" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
              {entry.pixKey}
            </p>
          )}
        </div>
      </td>
      <td className="py-4 px-4 text-right">
        <span className="text-sm font-semibold" style={{ color: amountColor }}>
          {isIn ? '+' : '-'} {formatCurrency(entry.amount)}
        </span>
        {entry.fees != null && entry.fees > 0 && (
          <p className="text-xs mt-0.5" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
            taxa: {formatCurrency(entry.fees)}
          </p>
        )}
      </td>
      <td className="py-4 px-4 text-center">
        <StatusBadge status={entry.status} />
      </td>
    </tr>
  )
}

export default function TransferenciasPage() {
  const [page, setPage] = useState(1)

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['transfers', page],
    queryFn: () =>
      walletApi.transfers({ page, perPage: PER_PAGE }).then((r) => r.data),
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
            Transferências
          </h1>
          <p style={{ color: MOVIBANK_COLORS.text.tertiary }}>
            Conta Digital — TED, PIX, P2P via Paytime
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/dashboard/pix-out"
            className="rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 hover:shadow-md hover:opacity-90"
            style={{
              backgroundColor: MOVIBANK_COLORS.primary.yellow,
              color: '#000',
            }}
          >
            PIX OUT
          </Link>
          <Link
            href="/dashboard/ted-out"
            className="rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 hover:shadow-md hover:opacity-90"
            style={{
              backgroundColor: MOVIBANK_COLORS.status.info,
              color: '#fff',
            }}
          >
            TED OUT
          </Link>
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
              Nenhuma transferência encontrada
            </p>
            <p
              className="text-sm mt-2"
              style={{ color: MOVIBANK_COLORS.text.disabled }}
            >
              As transferências aparecerão aqui quando realizadas via Paytime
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
                    {['Data', 'Tipo', 'Direção', 'Contraparte / Descrição', 'Valor', 'Status'].map(
                      (header, idx) => (
                        <th
                          key={header}
                          className={`py-3 px-4 text-xs font-semibold uppercase tracking-wider ${
                            idx === 4 ? 'text-right' : idx === 5 ? 'text-center' : 'text-left'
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
                    <TransferRow key={entry.id} entry={entry} />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paginação */}
            {lastPage > 1 && (
              <div
                className="flex items-center justify-between px-6 py-4"
                style={{ borderTop: `1px solid ${MOVIBANK_COLORS.border.dark}` }}
              >
                <span
                  className="text-sm"
                  style={{ color: MOVIBANK_COLORS.text.tertiary }}
                >
                  {total} transferência{total !== 1 ? 's' : ''} — Página {page} de {lastPage}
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
