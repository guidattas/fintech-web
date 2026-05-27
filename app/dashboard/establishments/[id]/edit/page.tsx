'use client'

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useParams, useRouter } from 'next/navigation'
import { useEstablishment, useUpdateEstablishment } from '@/hooks/use-establishments'
import type { EstablishmentDetails } from '@/lib/types'

type FormValues = {
  brandName: string
  companyName: string
  email: string
  phone: string
  accountType: string
  status: 'ENABLED' | 'DISABLED'
}

export default function EditEstablishmentPage() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id
  const { data, isLoading } = useEstablishment(id)
  const updateMutation = useUpdateEstablishment()

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      brandName: '',
      companyName: '',
      email: '',
      phone: '',
      accountType: '',
      status: 'ENABLED',
    },
  })

  useEffect(() => {
    if (!data) return
    reset({
      brandName: data.brandName,
      companyName: data.companyName,
      email: data.email,
      phone: data.phone,
      accountType: data.accountType,
      status: data.status,
    })
  }, [data, reset])

  async function onSubmit(values: FormValues) {
    if (!id) return
    await updateMutation.mutateAsync({
      id,
      payload: values as Partial<EstablishmentDetails>,
    })
    router.push(`/dashboard/establishments/${id}`)
  }

  if (isLoading || !data) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-10 text-center text-slate-400">
        Carregando formulário de edição...
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Editar {data.brandName}</h1>
          <p className="text-sm text-slate-400">Atualize os dados principais do estabelecimento.</p>
        </div>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-full border border-slate-700 bg-slate-900/90 px-4 py-2 text-sm text-slate-200 hover:border-emerald-500"
        >
          Voltar
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-400">
            Nome fantasia
            <input
              {...register('brandName', { required: true })}
              className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-400">
            Razão social
            <input
              {...register('companyName', { required: true })}
              className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-400">
            E-mail
            <input
              type="email"
              {...register('email', { required: true })}
              className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-400">
            Telefone
            <input
              {...register('phone', { required: true })}
              className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-400">
            Modalidade de conta
            <input
              {...register('accountType', { required: true })}
              className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-400">
            Status
            <select
              {...register('status')}
              className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
            >
              <option value="ENABLED">Habilitado</option>
              <option value="DISABLED">Desabilitado</option>
            </select>
          </label>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-full border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-200 hover:border-emerald-500"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
          >
            {isSubmitting ? 'Salvando...' : 'Salvar alterações'}
          </button>
        </div>
      </form>
    </div>
  )
}
