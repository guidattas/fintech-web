'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { pixOutApi } from '@/lib/api'
import { MOVIBANK_COLORS } from '@/lib/movibank-colors'
import type { PixKeyType, PixOutInitResponse, PixOutEntry } from '@/lib/types'

// ─── helpers ────────────────────────────────────────────────────────────────

const KEY_TYPES: { value: PixKeyType; label: string; placeholder: string }[] = [
  { value: 'CPF', label: 'CPF', placeholder: '000.000.000-00' },
  { value: 'CNPJ', label: 'CNPJ', placeholder: '00.000.000/0001-00' },
  { value: 'EMAIL', label: 'E-mail', placeholder: 'destinatario@email.com' },
  { value: 'PHONE', label: 'Telefone', placeholder: '+55 11 99999-9999' },
  { value: 'RANDOM', label: 'Chave aleatória', placeholder: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx' },
  { value: 'HASH', label: 'Copia e cola', placeholder: 'Cole o código aqui...' },
]

const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  PENDING:   { label: 'Pendente',   color: MOVIBANK_COLORS.status.pending },
  CONFIRMED: { label: 'Confirmado', color: MOVIBANK_COLORS.status.enabled },
  FAILED:    { label: 'Falhou',     color: MOVIBANK_COLORS.status.error },
  EXPIRED:   { label: 'Expirado',   color: MOVIBANK_COLORS.text.tertiary },
  CANCELLED: { label: 'Cancelado',  color: MOVIBANK_COLORS.text.disabled },
}

function fmt(v: number) {
  return `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

// ─── sub-components ─────────────────────────────────────────────────────────

function StepIndicator({ step }: { step: 1 | 2 | 3 }) {
  const steps = ['Chave PIX', 'Confirmar', 'Concluído']
  return (
    <div className="flex items-center gap-2 mb-8">
      {steps.map((label, i) => {
        const n = i + 1
        const active = n === step
        const done = n < step
        return (
          <div key={label} className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all"
              style={{
                backgroundColor: done || active
                  ? MOVIBANK_COLORS.primary.yellow
                  : MOVIBANK_COLORS.bg.medium,
                color: done || active
                  ? MOVIBANK_COLORS.bg.darkest
                  : MOVIBANK_COLORS.text.tertiary,
              }}
            >
              {done ? '✓' : n}
            </div>
            <span
              className="text-sm font-medium"
              style={{ color: active ? MOVIBANK_COLORS.text.primary : MOVIBANK_COLORS.text.tertiary }}
            >
              {label}
            </span>
            {i < steps.length - 1 && (
              <div
                className="w-12 h-0.5 mx-1"
                style={{ backgroundColor: done ? MOVIBANK_COLORS.primary.yellow : MOVIBANK_COLORS.border.medium }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

function HistoryEntry({ entry }: { entry: PixOutEntry }) {
  const cfg = STATUS_CONFIG[entry.status] ?? { label: entry.status, color: MOVIBANK_COLORS.text.tertiary }
  return (
    <div
      className="flex items-center justify-between py-3 px-4 rounded-lg"
      style={{ backgroundColor: MOVIBANK_COLORS.bg.medium }}
    >
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color: MOVIBANK_COLORS.text.primary }}>
          {entry.recipientName ?? entry.pixKey}
        </p>
        <p className="text-xs mt-0.5" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
          {entry.pixKeyType} · {fmtDate(entry.createdAt)}
        </p>
      </div>
      <div className="text-right ml-4 shrink-0">
        {entry.amount != null && (
          <p className="text-sm font-semibold" style={{ color: MOVIBANK_COLORS.status.error }}>
            -{fmt(entry.amount)}
          </p>
        )}
        <span
          className="inline-flex items-center gap-1 text-xs"
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cfg.color }} />
          <span style={{ color: MOVIBANK_COLORS.text.secondary }}>{cfg.label}</span>
        </span>
      </div>
    </div>
  )
}

// ─── main component ──────────────────────────────────────────────────────────

export default function PixOutPage() {
  // step 1 — key form
  const [keyType, setKeyType] = useState<PixKeyType>('RANDOM')
  const [keyValue, setKeyValue] = useState('')
  const [description, setDescription] = useState('')

  // step 2 — confirm
  const [intent, setIntent] = useState<PixOutInitResponse | null>(null)
  const [amount, setAmount] = useState('')
  const [pin, setPin] = useState('')

  // ui state
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [confirmResult, setConfirmResult] = useState<{ amount: number; status: string } | null>(null)

  const { data: history, refetch: refetchHistory } = useQuery({
    queryKey: ['pix-out-history'],
    queryFn: () => pixOutApi.list({ perPage: 10 }).then((r) => r.data),
  })

  const selectedType = KEY_TYPES.find((t) => t.value === keyType)!

  // ── Step 1: INIT ──────────────────────────────────────────────────────────
  async function handleInit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!keyValue.trim()) {
      setError('Informe a chave PIX')
      return
    }
    setLoading(true)
    try {
      const res = await pixOutApi.init(
        keyType,
        keyType !== 'HASH' ? keyValue.trim() : undefined,
        keyType === 'HASH' ? keyValue.trim() : undefined,
        description || undefined,
      )
      setIntent(res.data)
      setStep(2)
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Erro ao validar chave PIX. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  // ── Step 2: CONFIRM ────────────────────────────────────────────────────────
  async function handleConfirm(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const amountNum = parseFloat(amount.replace(',', '.'))
    if (!amountNum || amountNum <= 0) {
      setError('Informe um valor válido')
      return
    }
    if (!pin) {
      setError('Informe sua senha de autorização')
      return
    }
    setLoading(true)
    try {
      const res = await pixOutApi.confirm(intent!.intentId, amountNum, pin, description || undefined)
      setConfirmResult({ amount: res.data.amount, status: res.data.status })
      setStep(3)
      refetchHistory()
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Erro ao confirmar transferência.')
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setStep(1)
    setKeyValue('')
    setDescription('')
    setAmount('')
    setPin('')
    setIntent(null)
    setConfirmResult(null)
    setError('')
  }

  const inputStyle = {
    backgroundColor: MOVIBANK_COLORS.bg.medium,
    border: `1px solid ${MOVIBANK_COLORS.border.medium}`,
    color: MOVIBANK_COLORS.text.primary,
    borderRadius: '0.5rem',
    padding: '0.625rem 0.875rem',
    width: '100%',
    fontSize: '0.875rem',
    outline: 'none',
  }

  const labelStyle = {
    color: MOVIBANK_COLORS.text.tertiary,
    fontSize: '0.75rem',
    fontWeight: 600,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    display: 'block',
    marginBottom: '0.375rem',
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: MOVIBANK_COLORS.text.primary }}>
          PIX OUT
        </h1>
        <p style={{ color: MOVIBANK_COLORS.text.tertiary }}>
          Transferência via PIX — Conta Digital Paytime
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* ── Formulário ── */}
        <div
          className="lg:col-span-3 rounded-xl p-6"
          style={{
            backgroundColor: MOVIBANK_COLORS.bg.dark,
            border: `1px solid ${MOVIBANK_COLORS.border.dark}`,
          }}
        >
          <StepIndicator step={step} />

          {/* STEP 1 — Chave PIX */}
          {step === 1 && (
            <form onSubmit={handleInit} className="space-y-5">
              <div>
                <label style={labelStyle}>Tipo de chave</label>
                <div className="grid grid-cols-3 gap-2">
                  {KEY_TYPES.map((t) => (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => { setKeyType(t.value); setKeyValue('') }}
                      className="py-2 px-3 rounded-lg text-xs font-semibold transition-all"
                      style={{
                        backgroundColor: keyType === t.value
                          ? MOVIBANK_COLORS.primary.yellow
                          : MOVIBANK_COLORS.bg.medium,
                        color: keyType === t.value
                          ? MOVIBANK_COLORS.bg.darkest
                          : MOVIBANK_COLORS.text.secondary,
                        border: `1px solid ${keyType === t.value ? MOVIBANK_COLORS.primary.yellow : MOVIBANK_COLORS.border.medium}`,
                      }}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={labelStyle}>
                  {keyType === 'HASH' ? 'Código copia e cola' : 'Chave PIX'}
                </label>
                <input
                  style={inputStyle}
                  value={keyValue}
                  onChange={(e) => setKeyValue(e.target.value)}
                  placeholder={selectedType.placeholder}
                  autoComplete="off"
                />
              </div>

              <div>
                <label style={labelStyle}>Descrição (opcional)</label>
                <input
                  style={inputStyle}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ex: pagamento fornecedor"
                  maxLength={140}
                />
              </div>

              {error && (
                <p className="text-sm font-medium" style={{ color: MOVIBANK_COLORS.status.error }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg font-semibold transition-all hover:shadow-lg disabled:opacity-60"
                style={{
                  backgroundColor: MOVIBANK_COLORS.primary.yellow,
                  color: MOVIBANK_COLORS.bg.darkest,
                }}
              >
                {loading ? 'Validando chave...' : 'Continuar →'}
              </button>
            </form>
          )}

          {/* STEP 2 — Confirmar */}
          {step === 2 && intent && (
            <form onSubmit={handleConfirm} className="space-y-5">
              {/* Info do recebedor */}
              {intent.recipient && (
                <div
                  className="rounded-lg p-4 space-y-1"
                  style={{
                    backgroundColor: `${MOVIBANK_COLORS.status.enabled}10`,
                    border: `1px solid ${MOVIBANK_COLORS.status.enabled}30`,
                  }}
                >
                  <p className="text-xs font-semibold uppercase tracking-wide"
                    style={{ color: MOVIBANK_COLORS.status.enabled }}>
                    Recebedor identificado
                  </p>
                  <p className="text-sm font-medium" style={{ color: MOVIBANK_COLORS.text.primary }}>
                    {intent.recipient.name ?? '—'}
                  </p>
                  <p className="text-xs" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
                    CPF/CNPJ: {intent.recipient.document ?? '—'}
                  </p>
                  {intent.recipient.bank && (
                    <p className="text-xs" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
                      Banco: {intent.recipient.bank}
                    </p>
                  )}
                  <p className="text-xs" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
                    Chave ({intent.pixKeyType}): {intent.pixKey}
                  </p>
                </div>
              )}

              <div>
                <label style={labelStyle}>Valor (R$)</label>
                <input
                  style={inputStyle}
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0,00"
                  autoFocus
                />
              </div>

              <div>
                <label style={labelStyle}>Senha de autorização</label>
                <input
                  style={inputStyle}
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Digite sua senha para autorizar"
                  autoComplete="current-password"
                />
                <p className="text-xs mt-1" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
                  Máx. {3} tentativas · Expira em 5 min
                </p>
              </div>

              {error && (
                <p className="text-sm font-medium" style={{ color: MOVIBANK_COLORS.status.error }}>
                  {error}
                </p>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => { setStep(1); setError('') }}
                  className="flex-1 py-3 rounded-lg font-semibold transition-all"
                  style={{
                    border: `1px solid ${MOVIBANK_COLORS.border.medium}`,
                    color: MOVIBANK_COLORS.text.secondary,
                    backgroundColor: MOVIBANK_COLORS.bg.medium,
                  }}
                >
                  ← Voltar
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 rounded-lg font-semibold transition-all hover:shadow-lg disabled:opacity-60"
                  style={{
                    backgroundColor: MOVIBANK_COLORS.primary.yellow,
                    color: MOVIBANK_COLORS.bg.darkest,
                  }}
                >
                  {loading ? 'Processando...' : 'Confirmar transferência'}
                </button>
              </div>
            </form>
          )}

          {/* STEP 3 — Concluído */}
          {step === 3 && confirmResult && (
            <div className="text-center space-y-5 py-4">
              <div
                className="w-16 h-16 rounded-full mx-auto flex items-center justify-center text-3xl"
                style={{ backgroundColor: `${MOVIBANK_COLORS.status.enabled}20` }}
              >
                ✓
              </div>
              <div>
                <p className="text-lg font-bold" style={{ color: MOVIBANK_COLORS.text.primary }}>
                  Transferência enviada!
                </p>
                <p className="text-3xl font-bold mt-2" style={{ color: MOVIBANK_COLORS.primary.yellow }}>
                  {fmt(confirmResult.amount)}
                </p>
                <p className="text-sm mt-1" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
                  Status: {STATUS_CONFIG[confirmResult.status]?.label ?? confirmResult.status}
                </p>
              </div>
              <button
                type="button"
                onClick={reset}
                className="w-full py-3 rounded-lg font-semibold transition-all hover:shadow-lg"
                style={{
                  backgroundColor: MOVIBANK_COLORS.primary.yellow,
                  color: MOVIBANK_COLORS.bg.darkest,
                }}
              >
                Nova transferência
              </button>
            </div>
          )}
        </div>

        {/* ── Histórico ── */}
        <div
          className="lg:col-span-2 rounded-xl p-5"
          style={{
            backgroundColor: MOVIBANK_COLORS.bg.dark,
            border: `1px solid ${MOVIBANK_COLORS.border.dark}`,
          }}
        >
          <h3
            className="text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ color: MOVIBANK_COLORS.text.tertiary }}
          >
            Histórico recente
          </h3>
          {!history?.data?.length ? (
            <p className="text-sm text-center py-8" style={{ color: MOVIBANK_COLORS.text.disabled }}>
              Nenhuma transferência ainda
            </p>
          ) : (
            <div className="space-y-2">
              {history.data.map((entry) => (
                <HistoryEntry key={entry.id} entry={entry} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
