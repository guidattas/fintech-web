'use client'

import { useEffect, useState } from 'react'
import { FiCopy, FiCheck, FiCreditCard, FiGlobe, FiSmartphone } from 'react-icons/fi'
import { establishmentsApi } from '@/lib/api'
import type { EstablishmentSummary } from '@/lib/types'

const BANK = { code: '509', name: 'CELCOIN IP', agency: '0001', account: '42921657-5' }

export function FinancialSidebar() {
  const [establishment, setEstablishment] = useState<EstablishmentSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    establishmentsApi
      .list({ limit: 1 })
      .then((res) => {
        if (res.data.data && res.data.data.length > 0) {
          setEstablishment(res.data.data[0])
        }
      })
      .catch((err) => {
        console.error('Erro ao carregar estabelecimento:', err)
        setError('Não foi possível carregar')
      })
      .finally(() => setLoading(false))
  }, [])

  const copy = async () => {
    const txt = `Banco: ${BANK.code} - ${BANK.name}\nAgência: ${BANK.agency}\nConta: ${BANK.account}`
    try {
      await navigator.clipboard.writeText(txt)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }

  return (
    <aside className="hidden lg:flex w-80 shrink-0 flex-col gap-4 overflow-y-auto border-l border-gray-200 bg-[#F7F7F5] p-6">
      {/* Estabelecimento */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        {loading ? (
          <div className="space-y-3">
            <div className="h-4 w-32 animate-pulse rounded bg-gray-100" />
            <div className="h-3 w-40 animate-pulse rounded bg-gray-100" />
          </div>
        ) : error ? (
          <div className="text-sm text-gray-500">{error}</div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-xl text-base font-extrabold text-gray-900"
                style={{ background: 'linear-gradient(135deg, #F4B400 0%, #D99B00 100%)' }}
              >
                {(establishment?.brandName || 'D').charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-bold text-gray-900">
                  {establishment?.brandName || 'DATTAS'}
                </div>
                <div className="truncate text-[11px] text-gray-500">
                  {establishment?.email || '—'}
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {establishment?.status === 'ENABLED' ? 'HABILITADO' : (establishment?.status || 'ATIVO')}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Conta digital — logo abaixo do estabelecimento */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
          <FiCreditCard size={12} />
          Conta digital
        </div>
        <div className="mb-2 text-xs font-semibold text-gray-700">
          {BANK.code} · {BANK.name}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Agência</div>
            <div className="font-mono text-sm font-bold text-gray-900">{BANK.agency}</div>
          </div>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Conta</div>
            <div className="font-mono text-sm font-bold text-gray-900">{BANK.account}</div>
          </div>
        </div>
        <button
          onClick={copy}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-colors"
        >
          {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
          {copied ? 'Copiado!' : 'Copiar dados'}
        </button>
      </div>

      {/* Métodos de venda */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <div className="mb-3 text-[10px] font-bold uppercase tracking-wider text-gray-500">
          Métodos de venda
        </div>
        <div className="flex flex-col gap-2">
          <SalesMethodRow icon={<FiCreditCard size={14} />} label="Venda presencial" active />
          <SalesMethodRow icon={<FiGlobe size={14} />} label="Venda online" active />
          <SalesMethodRow icon={<FiSmartphone size={14} />} label="Tap on Phone" active />
        </div>
      </div>
    </aside>
  )
}

function SalesMethodRow({
  icon,
  label,
  active,
}: {
  icon: React.ReactNode
  label: string
  active: boolean
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50/50 px-3 py-2.5">
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-yellow-50 text-yellow-700">
          {icon}
        </span>
        <span className="text-[13px] font-semibold text-gray-900">{label}</span>
      </div>
      <span
        className={`inline-flex items-center gap-1 text-[10px] font-bold ${
          active ? 'text-emerald-600' : 'text-gray-400'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            active ? 'bg-emerald-500' : 'bg-gray-300'
          }`}
        />
        {active ? 'ATIVO' : 'INATIVO'}
      </span>
    </div>
  )
}
