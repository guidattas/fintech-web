'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { tedOutApi } from '@/lib/api'
import { MOVIBANK_COLORS } from '@/lib/movibank-colors'
import type { TedOutPrepareResponse, TedOutEntry } from '@/lib/types'

const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  PENDING:   { label: 'Pendente',   color: MOVIBANK_COLORS.status.pending },
  EXECUTED:  { label: 'Executado',  color: MOVIBANK_COLORS.status.enabled },
  FAILED:    { label: 'Falhou',     color: MOVIBANK_COLORS.status.error },
  EXPIRED:   { label: 'Expirado',   color: MOVIBANK_COLORS.text.tertiary },
  PROCESSING:{ label: 'Processando',color: MOVIBANK_COLORS.status.pending },
  PAID:      { label: 'Pago',       color: MOVIBANK_COLORS.status.enabled },
  CANCELED:  { label: 'Cancelado',  color: MOVIBANK_COLORS.text.disabled },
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

const inputStyle = (colors: typeof MOVIBANK_COLORS) => ({
  backgroundColor: colors.bg.medium,
  border: `1px solid ${colors.border.medium}`,
  color: colors.text.primary,
  borderRadius: '0.5rem',
  padding: '0.625rem 0.875rem',
  width: '100%',
  fontSize: '0.875rem',
  outline: 'none',
})

const labelStyle = (colors: typeof MOVIBANK_COLORS) => ({
  color: colors.text.tertiary,
  fontSize: '0.75rem',
  fontWeight: 600 as const,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.05em',
  display: 'block',
  marginBottom: '0.375rem',
})

function StepIndicator({ step }: { step: 1 | 2 | 3 }) {
  const steps = ['Dados', 'Confirmar', 'Concluído']
  return (
    <div className="flex items-center gap-2 mb-8">
      {steps.map((label, i) => {
        const n = i + 1
        const active = n === step
        const done = n < step
        return (
          <div key={label} className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              style={{
                backgroundColor: done || active ? MOVIBANK_COLORS.primary.yellow : MOVIBANK_COLORS.bg.medium,
                color: done || active ? MOVIBANK_COLORS.bg.darkest : MOVIBANK_COLORS.text.tertiary,
              }}
            >
              {done ? '✓' : n}
            </div>
            <span className="text-sm font-medium" style={{ color: active ? MOVIBANK_COLORS.text.primary : MOVIBANK_COLORS.text.tertiary }}>
              {label}
            </span>
            {i < steps.length - 1 && (
              <div className="w-12 h-0.5 mx-1" style={{ backgroundColor: done ? MOVIBANK_COLORS.primary.yellow : MOVIBANK_COLORS.border.medium }} />
            )}
          </div>
        )
      })}
    </div>
  )
}

function HistoryRow({ entry }: { entry: TedOutEntry }) {
  const cfg = STATUS_CONFIG[entry.paytimeStatus ?? entry.status] ?? STATUS_CONFIG[entry.status] ?? { label: entry.status, color: MOVIBANK_COLORS.text.tertiary }
  return (
    <div
      className="flex items-center justify-between py-3 px-4 rounded-lg"
      style={{ backgroundColor: MOVIBANK_COLORS.bg.medium }}
    >
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color: MOVIBANK_COLORS.text.primary }}>
          {entry.recipientName}
        </p>
        <p className="text-xs mt-0.5" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
          Banco {entry.bankCode} · {entry.accountType} · {fmtDate(entry.createdAt)}
        </p>
      </div>
      <div className="text-right ml-4 shrink-0">
        <p className="text-sm font-semibold" style={{ color: MOVIBANK_COLORS.status.error }}>
          -{fmt(entry.amount)}
        </p>
        <span className="inline-flex items-center gap-1 text-xs">
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cfg.color }} />
          <span style={{ color: MOVIBANK_COLORS.text.secondary }}>{cfg.label}</span>
        </span>
      </div>
    </div>
  )
}

export default function TedOutPage() {
  // Formulário step 1
  const [form, setForm] = useState({
    first_name: '', last_name: '', document: '',
    phone_number: '', email: '',
    bank_code: '', routing_number: '', routing_check_digit: '',
    account_number: '', account_check_digit: '',
    account_type: 'CHECKING' as 'CHECKING' | 'SAVINGS',
    amount: '', description: '', expected_at: '',
  })

  // step 2
  const [intent, setIntent] = useState<TedOutPrepareResponse | null>(null)
  const [pin, setPin] = useState('')

  // ui
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<{ amount: number; status: string } | null>(null)

  const { data: history, refetch: refetchHistory } = useQuery({
    queryKey: ['ted-out-history'],
    queryFn: () => tedOutApi.list({ perPage: 10 }).then((r) => r.data),
  })

  const is = inputStyle(MOVIBANK_COLORS)
  const ls = labelStyle(MOVIBANK_COLORS)

  function setF(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  async function handlePrepare(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const amountNum = parseFloat(form.amount.replace(',', '.'))
    if (!amountNum || amountNum <= 0) { setError('Informe um valor válido'); return }

    setLoading(true)
    try {
      const res = await tedOutApi.prepare({
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        document: form.document.replace(/\D/g, ''),
        phone_number: form.phone_number.replace(/\D/g, ''),
        email: form.email.trim(),
        bank_account: {
          bank_code: form.bank_code.trim(),
          routing_number: form.routing_number.trim(),
          routing_check_digit: form.routing_check_digit.trim() || undefined,
          account_number: form.account_number.trim(),
          account_check_digit: form.account_check_digit.trim(),
          type: form.account_type,
        },
        amount: amountNum,
        expected_at: form.expected_at.replace(/-/g, '') || undefined,
        description: form.description.trim() || undefined,
      })
      setIntent(res.data)
      setStep(2)
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Erro ao preparar transferência TED.')
    } finally {
      setLoading(false)
    }
  }

  async function handleExecute(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!pin) { setError('Informe sua senha de autorização'); return }

    setLoading(true)
    try {
      const res = await tedOutApi.execute(intent!.intentId, pin)
      setResult({ amount: res.data.amount, status: res.data.status })
      setStep(3)
      refetchHistory()
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Erro ao executar TED.')
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setStep(1); setIntent(null); setResult(null)
    setPin(''); setError('')
    setForm({ first_name:'', last_name:'', document:'', phone_number:'', email:'',
      bank_code:'', routing_number:'', routing_check_digit:'', account_number:'',
      account_check_digit:'', account_type:'CHECKING', amount:'', description:'', expected_at:'' })
  }

  const fieldRow = (label: string, ...fields: React.ReactNode[]) => (
    <div className={`grid gap-3 ${fields.length > 1 ? `grid-cols-${fields.length}` : ''}`}>
      {fields.length === 1 ? (
        <div><label style={ls}>{label}</label>{fields[0]}</div>
      ) : fields.map((f, i) => <div key={i}>{f}</div>)}
    </div>
  )

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: MOVIBANK_COLORS.text.primary }}>TED OUT</h1>
        <p style={{ color: MOVIBANK_COLORS.text.tertiary }}>Transferência bancária via TED — Conta Digital Paytime</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* ── Formulário ── */}
        <div
          className="lg:col-span-3 rounded-xl p-6"
          style={{ backgroundColor: MOVIBANK_COLORS.bg.dark, border: `1px solid ${MOVIBANK_COLORS.border.dark}` }}
        >
          <StepIndicator step={step} />

          {/* STEP 1 — Dados */}
          {step === 1 && (
            <form onSubmit={handlePrepare} className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
                Dados do recebedor
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label style={ls}>Nome</label>
                  <input style={is} value={form.first_name} onChange={setF('first_name')} placeholder="João" required />
                </div>
                <div>
                  <label style={ls}>Sobrenome</label>
                  <input style={is} value={form.last_name} onChange={setF('last_name')} placeholder="Silva" required />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label style={ls}>CPF / CNPJ</label>
                  <input style={is} value={form.document} onChange={setF('document')} placeholder="000.000.000-00" required />
                </div>
                <div>
                  <label style={ls}>Telefone</label>
                  <input style={is} value={form.phone_number} onChange={setF('phone_number')} placeholder="27999999999" required />
                </div>
              </div>

              <div>
                <label style={ls}>E-mail</label>
                <input style={is} type="email" value={form.email} onChange={setF('email')} placeholder="joao@email.com" required />
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider pt-2" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
                Dados bancários
              </p>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label style={ls}>Banco</label>
                  <input style={is} value={form.bank_code} onChange={setF('bank_code')} placeholder="246" required />
                </div>
                <div>
                  <label style={ls}>Agência</label>
                  <input style={is} value={form.routing_number} onChange={setF('routing_number')} placeholder="4587" required />
                </div>
                <div>
                  <label style={ls}>Dígito ag.</label>
                  <input style={is} value={form.routing_check_digit} onChange={setF('routing_check_digit')} placeholder="1" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label style={ls}>Conta</label>
                  <input style={is} value={form.account_number} onChange={setF('account_number')} placeholder="14548754" required />
                </div>
                <div>
                  <label style={ls}>Dígito</label>
                  <input style={is} value={form.account_check_digit} onChange={setF('account_check_digit')} placeholder="2" required />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label style={ls}>Tipo de conta</label>
                  <select
                    style={{ ...is, cursor: 'pointer' }}
                    value={form.account_type}
                    onChange={setF('account_type')}
                  >
                    <option value="CHECKING">Corrente</option>
                    <option value="SAVINGS">Poupança</option>
                  </select>
                </div>
                <div>
                  <label style={ls}>Valor (R$)</label>
                  <input style={is} type="number" min="0.01" step="0.01" value={form.amount} onChange={setF('amount')} placeholder="0,00" required />
                </div>
              </div>

              <div>
                <label style={ls}>Descrição (opcional)</label>
                <input style={is} value={form.description} onChange={setF('description')} placeholder="Ex: pagamento fornecedor" maxLength={140} />
              </div>

              {error && <p className="text-sm font-medium" style={{ color: MOVIBANK_COLORS.status.error }}>{error}</p>}

              <button
                type="submit" disabled={loading}
                className="w-full py-3 rounded-lg font-semibold transition-all hover:shadow-lg disabled:opacity-60"
                style={{ backgroundColor: MOVIBANK_COLORS.primary.yellow, color: MOVIBANK_COLORS.bg.darkest }}
              >
                {loading ? 'Validando...' : 'Continuar →'}
              </button>
            </form>
          )}

          {/* STEP 2 — Confirmar */}
          {step === 2 && intent && (
            <form onSubmit={handleExecute} className="space-y-5">
              {/* Resumo */}
              <div
                className="rounded-lg p-4 space-y-2"
                style={{ backgroundColor: `${MOVIBANK_COLORS.status.info}10`, border: `1px solid ${MOVIBANK_COLORS.status.info}30` }}
              >
                <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: MOVIBANK_COLORS.status.info }}>
                  Resumo da transferência
                </p>
                <div className="space-y-1 text-sm">
                  {[
                    ['Destinatário', intent.recipient.name],
                    ['CPF/CNPJ', intent.recipient.document],
                    ['Banco', intent.recipient.bank],
                    ['Conta', `${intent.recipient.account} (${intent.recipient.accountType})`],
                    ['Valor', fmt(intent.amount)],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span style={{ color: MOVIBANK_COLORS.text.tertiary }}>{k}</span>
                      <span className="font-medium" style={{ color: MOVIBANK_COLORS.text.primary }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label style={ls}>Senha de autorização</label>
                <input
                  style={is} type="password" value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Digite sua senha para autorizar"
                  autoComplete="current-password" autoFocus
                />
                <p className="text-xs mt-1" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
                  Máx. 3 tentativas · Expira em 10 min
                </p>
              </div>

              {error && <p className="text-sm font-medium" style={{ color: MOVIBANK_COLORS.status.error }}>{error}</p>}

              <div className="flex gap-3">
                <button
                  type="button" onClick={() => { setStep(1); setError('') }}
                  className="flex-1 py-3 rounded-lg font-semibold transition-all"
                  style={{ border: `1px solid ${MOVIBANK_COLORS.border.medium}`, color: MOVIBANK_COLORS.text.secondary, backgroundColor: MOVIBANK_COLORS.bg.medium }}
                >
                  ← Voltar
                </button>
                <button
                  type="submit" disabled={loading}
                  className="flex-1 py-3 rounded-lg font-semibold transition-all hover:shadow-lg disabled:opacity-60"
                  style={{ backgroundColor: MOVIBANK_COLORS.primary.yellow, color: MOVIBANK_COLORS.bg.darkest }}
                >
                  {loading ? 'Processando...' : 'Confirmar TED'}
                </button>
              </div>
            </form>
          )}

          {/* STEP 3 — Concluído */}
          {step === 3 && result && (
            <div className="text-center space-y-5 py-4">
              <div
                className="w-16 h-16 rounded-full mx-auto flex items-center justify-center text-3xl"
                style={{ backgroundColor: `${MOVIBANK_COLORS.status.enabled}20` }}
              >
                ✓
              </div>
              <div>
                <p className="text-lg font-bold" style={{ color: MOVIBANK_COLORS.text.primary }}>TED enviada!</p>
                <p className="text-3xl font-bold mt-2" style={{ color: MOVIBANK_COLORS.primary.yellow }}>
                  {fmt(result.amount)}
                </p>
                <p className="text-sm mt-1" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
                  {STATUS_CONFIG[result.status]?.label ?? result.status} · sujeito ao horário bancário
                </p>
              </div>
              <button
                type="button" onClick={reset}
                className="w-full py-3 rounded-lg font-semibold transition-all hover:shadow-lg"
                style={{ backgroundColor: MOVIBANK_COLORS.primary.yellow, color: MOVIBANK_COLORS.bg.darkest }}
              >
                Nova transferência TED
              </button>
            </div>
          )}
        </div>

        {/* ── Histórico ── */}
        <div
          className="lg:col-span-2 rounded-xl p-5"
          style={{ backgroundColor: MOVIBANK_COLORS.bg.dark, border: `1px solid ${MOVIBANK_COLORS.border.dark}` }}
        >
          <h3 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: MOVIBANK_COLORS.text.tertiary }}>
            Histórico recente
          </h3>
          {!history?.data?.length ? (
            <p className="text-sm text-center py-8" style={{ color: MOVIBANK_COLORS.text.disabled }}>
              Nenhuma TED ainda
            </p>
          ) : (
            <div className="space-y-2">
              {history.data.map((entry) => <HistoryRow key={entry.id} entry={entry} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
