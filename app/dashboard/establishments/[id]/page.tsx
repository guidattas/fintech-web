'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useEstablishment } from '@/hooks/use-establishments'

function DetailRow({ label, value }: { label: string; value: string | number | undefined }) {
  return (
    <div className="grid gap-1">
      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</span>
      <span className="text-sm text-slate-100">{value ?? '—'}</span>
    </div>
  )
}

export default function EstablishmentDetailsPage() {
  const { id } = useParams()
  const { data, isLoading } = useEstablishment(id)

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-10 text-center text-slate-400">
        Carregando detalhe do estabelecimento...
      </div>
    )
  }

  if (!data) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-10 text-center text-slate-400">
        Estabelecimento não encontrado.
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">{data.brandName}</h1>
          <p className="text-sm text-slate-400">Detalhes completos do estabelecimento</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard/establishments"
            className="rounded-full border border-slate-700 bg-slate-900/90 px-4 py-2 text-sm text-slate-200 transition hover:border-emerald-500"
          >
            Voltar
          </Link>
          <Link
            href={`/dashboard/establishments/${data.id}/edit`}
            className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Editar
          </Link>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-4">
          <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Dados principais</p>
                <h2 className="mt-2 text-xl font-semibold text-white">Informações do estabelecimento</h2>
              </div>
              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${data.status === 'ENABLED' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-slate-700/50 text-slate-300'}`}>
                {data.status === 'ENABLED' ? 'Habilitado' : 'Desabilitado'}
              </span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <DetailRow label="Nome fantasia" value={data.brandName} />
              <DetailRow label="Razão social" value={data.companyName} />
              <DetailRow label="CNPJ" value={data.cnpj} />
              <DetailRow label="MCC" value={data.mcc} />
              <DetailRow label="Faturamento mensal" value={`R$ ${data.monthlyRevenue.toLocaleString('pt-BR')}`} />
              <DetailRow label="Modalidade de conta" value={data.accountType} />
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
            <h3 className="text-lg font-semibold text-white">Responsável</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <DetailRow label="Nome" value={data.responsible.name} />
              <DetailRow label="CPF" value={data.responsible.cpf} />
              <DetailRow label="E-mail" value={data.responsible.email} />
              <DetailRow label="Celular" value={data.responsible.phone} />
              <DetailRow label="Data nascimento" value={new Date(data.responsible.birthDate).toLocaleDateString('pt-BR')} />
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
            <h3 className="text-lg font-semibold text-white">Banking</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <DetailRow label="Instituição" value={data.banking.institution} />
              <DetailRow label="Banco" value={data.banking.bankCode} />
              <DetailRow label="Agência" value={data.banking.branch} />
              <DetailRow label="Conta" value={data.banking.account} />
              <DetailRow label="Tipo de conta" value={data.banking.accountType} />
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
            <h3 className="text-lg font-semibold text-white">Limites</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {data.limits.map((limit) => (
                <div key={limit.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{limit.key.replaceAll('_', ' ')}</p>
                  <p className="mt-2 text-lg font-semibold text-white">R$ {limit.value.toLocaleString('pt-BR')}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-4">
          <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
            <h3 className="text-lg font-semibold text-white">Address</h3>
            <div className="mt-5 space-y-3 text-sm text-slate-200">
              <DetailRow label="Rua" value={data.address.street} />
              <DetailRow label="Número" value={data.address.number} />
              <DetailRow label="Complemento" value={data.address.complement} />
              <DetailRow label="Bairro" value={data.address.neighborhood} />
              <DetailRow label="Cidade" value={data.address.city} />
              <DetailRow label="Estado" value={data.address.state} />
              <DetailRow label="CEP" value={data.address.zipCode} />
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
            <h3 className="text-lg font-semibold text-white">Configurações de venda</h3>
            <div className="mt-5 grid gap-4 text-sm text-slate-200">
              <DetailRow label="Código ativação" value={data.activationCode} />
              <DetailRow label="E-mail" value={data.email} />
              <DetailRow label="Telefone" value={data.phone} />
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
            <h3 className="text-lg font-semibold text-white">3DS</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <DetailRow label="API trigger" value={`R$ ${data.salesPlan.apiTrigger3ds.toLocaleString('pt-BR')}`} />
              <DetailRow label="API obrigatório" value={`R$ ${data.salesPlan.apiRequired3ds.toLocaleString('pt-BR')}`} />
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
            <h3 className="text-lg font-semibold text-white">Permissões</h3>
            <div className="mt-5 grid gap-3">
              {data.permissions.map((permission) => (
                <div key={permission.id} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3">
                  <span className="text-sm text-slate-200">{permission.name}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${permission.enabled ? 'bg-emerald-500/10 text-emerald-300' : 'bg-slate-700/50 text-slate-400'}`}>
                    {permission.enabled ? 'Ativa' : 'Inativa'}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
            <h3 className="text-lg font-semibold text-white">Documentos</h3>
            {data.documents.length === 0 ? (
              <p className="mt-4 text-sm text-slate-400">Nenhum documento registrado.</p>
            ) : (
              <div className="mt-5 space-y-3">
                {data.documents.map((document) => (
                  <div key={document.id} className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3">
                    <p className="font-medium text-white">{document.name}</p>
                    <p className="text-sm text-slate-400">{document.type}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
