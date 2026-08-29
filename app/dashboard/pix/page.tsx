'use client'

import { pixApi } from '@/lib/api'
import { formatCurrency } from '@/lib/format'
import type { PixChargeResponse } from '@/lib/types'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { FiCheck, FiCopy } from 'react-icons/fi'

export default function PixPage() {
  const queryClient = useQueryClient()
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [provider, setProvider] = useState<'auto' | 'fake' | 'paytime'>('auto')
  const [charge, setCharge] = useState<PixChargeResponse | null>(null)
  const [copied, setCopied] = useState(false)
  const [message, setMessage] = useState('')

  const createMutation = useMutation({
    mutationFn: () =>
      pixApi
        .create(parseFloat(amount), description || undefined, provider)
        .then((r) => r.data),
    onSuccess: (data) => {
      setCharge(data)
      setMessage('')
    },
    onError: (err: unknown) => {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ?? 'Erro ao criar PIX'
      setMessage(String(msg))
    },
  })

  const simulateMutation = useMutation({
    mutationFn: (id: string) => pixApi.simulate(id).then((r) => r.data),
    onSuccess: () => {
      setMessage('Pagamento simulado! Saldo atualizado.')
      setCharge(null)
      setAmount('')
      setDescription('')
      queryClient.invalidateQueries({ queryKey: ['me'] })
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
    },
    onError: () => setMessage('Erro ao simular pagamento'),
  })

  function copyQr() {
    if (charge?.qrCode) {
      navigator.clipboard.writeText(charge.qrCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">PIX</h1>
        <p className="text-slate-400">
          Crie uma cobrança fake e simule o recebimento
        </p>
      </div>

      {!charge ? (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            createMutation.mutate()
          }}
          className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/50 p-6"
        >
          <div>
            <label className="mb-1.5 block text-sm text-slate-400">
              Valor (R$)
            </label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white outline-none focus:border-emerald-500"
              placeholder="100.00"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-slate-400">
              Provedor
            </label>
            <select
              value={provider}
              onChange={(e) =>
                setProvider(e.target.value as 'auto' | 'fake' | 'paytime')
              }
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white outline-none focus:border-emerald-500"
            >
              <option value="auto">Automático (provedor real se configurado)</option>
              <option value="fake">Fake local (simular)</option>
              <option value="paytime">Cobrança real (webhook)</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-slate-400">
              Descrição (opcional)
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white outline-none focus:border-emerald-500"
              placeholder="Pagamento teste"
            />
          </div>
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="w-full rounded-lg bg-emerald-600 py-3 font-medium text-white hover:bg-emerald-500 disabled:opacity-50"
          >
            {createMutation.isPending ? 'Gerando...' : 'Gerar cobrança PIX'}
          </button>
        </form>
      ) : (
        <div className="space-y-4 rounded-xl border border-emerald-500/30 bg-slate-900/50 p-6">
          <div className="text-center">
            <p className="text-sm text-slate-400">Valor da cobrança</p>
            <p className="text-3xl font-bold text-emerald-400">
              {formatCurrency(charge.amount)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Status: {charge.status}
              {charge.provider ? ` · ${charge.provider}` : ''}
            </p>
          </div>

          <div className="rounded-lg bg-slate-950 p-4">
            <p className="mb-2 text-xs font-medium uppercase text-slate-500">
              QR Code (fake)
            </p>
            <p className="break-all font-mono text-xs text-slate-300">
              {charge.qrCode}
            </p>
            <button
              type="button"
              onClick={copyQr}
              className="mt-3 flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300"
            >
              {copied ? <FiCheck /> : <FiCopy />}
              {copied ? 'Copiado!' : 'Copiar código'}
            </button>
          </div>

          {charge.provider !== 'paytime' && (
            <button
              type="button"
              onClick={() => simulateMutation.mutate(charge.id)}
              disabled={simulateMutation.isPending}
              className="w-full rounded-lg bg-emerald-600 py-3 font-medium text-white hover:bg-emerald-500 disabled:opacity-50"
            >
              {simulateMutation.isPending
                ? 'Processando...'
                : 'Simular pagamento recebido'}
            </button>
          )}
          {charge.provider === 'paytime' && (
            <p className="text-center text-sm text-slate-400">
              Pagamento confirmado automaticamente via webhook Paytime.
            </p>
          )}

          <button
            type="button"
            onClick={() => setCharge(null)}
            className="w-full text-sm text-slate-500 hover:text-slate-300"
          >
            Nova cobrança
          </button>
        </div>
      )}

      {message && (
        <p
          className={`rounded-lg px-4 py-3 text-sm ${
            message.includes('sucesso') || message.includes('atualizado')
              ? 'bg-emerald-500/10 text-emerald-400'
              : 'bg-red-500/10 text-red-400'
          }`}
        >
          {message}
        </p>
      )}
    </div>
  )
}
