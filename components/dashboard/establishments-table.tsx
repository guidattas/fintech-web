'use client'

import Link from 'next/link'
import type { EstablishmentSummary } from '@/lib/types'

type Props = {
  establishments: EstablishmentSummary[]
}

export function EstablishmentsTable({ establishments }: Props) {
  if (establishments.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900/70 p-10 text-center text-slate-400">
        Nenhum estabelecimento encontrado.
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950">
      <table className="min-w-full border-separate border-spacing-0 text-left">
        <thead className="bg-slate-950/80 text-slate-400">
          <tr>
            <th className="border-b border-slate-800 px-4 py-4 text-sm font-semibold">
              Nome fantasia
            </th>
            <th className="border-b border-slate-800 px-4 py-4 text-sm font-semibold">
              CNPJ
            </th>
            <th className="border-b border-slate-800 px-4 py-4 text-sm font-semibold">
              E-mail
            </th>
            <th className="border-b border-slate-800 px-4 py-4 text-sm font-semibold">
              Status
            </th>
            <th className="border-b border-slate-800 px-4 py-4 text-sm font-semibold">
              Criado em
            </th>
            <th className="border-b border-slate-800 px-4 py-4 text-sm font-semibold">
              Ações
            </th>
          </tr>
        </thead>
        <tbody>
          {establishments.map((establishment) => (
            <tr key={establishment.id} className="border-b border-slate-900/80 last:border-none">
              <td className="px-4 py-4 text-sm text-slate-100">
                {establishment.brandName}
                <div className="text-xs text-slate-500">{establishment.companyName}</div>
              </td>
              <td className="px-4 py-4 text-sm text-slate-200">{establishment.cnpj}</td>
              <td className="px-4 py-4 text-sm text-slate-200">{establishment.email}</td>
              <td className="px-4 py-4 text-sm">
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${establishment.status === 'ENABLED' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-slate-700/50 text-slate-300'}`}>
                  {establishment.status === 'ENABLED' ? 'Habilitado' : 'Desabilitado'}
                </span>
              </td>
              <td className="px-4 py-4 text-sm text-slate-500">
                {new Date(establishment.createdAt).toLocaleDateString('pt-BR')}
              </td>
              <td className="px-4 py-4 text-sm text-slate-200">
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/dashboard/establishments/${establishment.id}`}
                    className="rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1 text-xs text-slate-200 transition hover:border-emerald-500 hover:text-emerald-300"
                  >
                    Ver
                  </Link>
                  <Link
                    href={`/dashboard/establishments/${establishment.id}/edit`}
                    className="rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1 text-xs text-slate-200 transition hover:border-cyan-500 hover:text-cyan-300"
                  >
                    Editar
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
