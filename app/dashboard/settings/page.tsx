'use client'

import { userApi } from '@/lib/api'
import { useQuery } from '@tanstack/react-query'

export default function SettingsPage() {
  const { data: me, isLoading } = useQuery({
    queryKey: ['me'],
    queryFn: () => userApi.me().then((r) => r.data),
  })

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Configurações</h1>
        <p className="text-slate-400">Gerencie sua conta e preferências</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="text-xl font-semibold text-white">Dados da conta</h2>
          <dl className="mt-6 space-y-4 text-sm text-slate-300">
            <div className="flex justify-between border-b border-slate-800/60 pb-3">
              <span>Nome</span>
              <span className="font-medium text-white">{isLoading ? 'Carregando...' : me?.nome ?? '—'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-800/60 pb-3">
              <span>E-mail</span>
              <span className="font-medium text-white">{isLoading ? 'Carregando...' : me?.email ?? '—'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-800/60 pb-3">
              <span>Saldo</span>
              <span className="font-medium text-emerald-400">
                {isLoading ? '—' : `R$ ${(me?.saldo ?? 0).toFixed(2)}`}
              </span>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="text-xl font-semibold text-white">Segurança</h2>
          <div className="mt-6 space-y-4 text-sm text-slate-300">
            <p>Autenticação segura com JWT e proteção de sessão.</p>
            <p>Recomendado: use senha forte e mantenha seu dispositivo protegido.</p>
            <button
              type="button"
              className="mt-4 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Atualizar senha
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
