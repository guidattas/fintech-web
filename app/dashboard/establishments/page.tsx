'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { EstablishmentsTable } from '@/components/dashboard/establishments-table'
import { useEstablishmentList } from '@/hooks/use-establishments'

const statusOptions = [
  { label: 'Todos', value: '' },
  { label: 'Habilitado', value: 'ENABLED' },
  { label: 'Desabilitado', value: 'DISABLED' },
]

export default function EstablishmentsPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)

  const { data, isLoading, isFetching } = useEstablishmentList({
    search: search || undefined,
    status: status || undefined,
    page,
    limit: 10,
  })

  const totalPages = useMemo(() => {
    if (!data) return 1
    return Math.max(1, Math.ceil(data.total / data.limit))
  }, [data])

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Estabelecimentos</h1>
          <p className="text-sm text-slate-400">
            Gestão de estabelecimentos, regras, permissões e limites.
          </p>
        </div>
        <Link
          href="/dashboard/establishments/create"
          className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          Novo estabelecimento
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_0.8fr]">
        <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-400">
              Buscar
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Nome, CNPJ, email..."
                className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-400">
              Status
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500"
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
          <p className="text-sm text-slate-400">Resumo</p>
          <div className="mt-4 grid gap-3">
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-4">
              <p className="text-sm text-slate-400">Total de estabelecimentos</p>
              <p className="mt-2 text-3xl font-semibold text-white">{data?.total ?? '—'}</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-4">
              <p className="text-sm text-slate-400">Última atualização</p>
              <p className="mt-2 text-base text-white">
                {isFetching ? 'Atualizando...' : 'Sincronizado'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-10 text-center text-slate-400">
            Carregando estabelecimentos...
          </div>
        ) : (
          <EstablishmentsTable establishments={data?.data ?? []} />
        )}

        <div className="flex items-center justify-between rounded-3xl border border-slate-800 bg-slate-950/80 px-4 py-4 text-sm text-slate-400">
          <span>
            Página {page} de {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((current) => Math.max(current - 1, 1))}
              className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Anterior
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((current) => Math.min(current + 1, totalPages))}
              className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Próxima
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
