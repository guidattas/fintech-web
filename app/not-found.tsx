'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FiArrowLeft, FiHome } from 'react-icons/fi'
import Image from 'next/image'

export default function NotFound() {
  const router = useRouter()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F7F5] px-6">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <Image
          src="/movibank-logo.svg"
          alt="Movibank"
          width={140}
          height={32}
          className="mx-auto mb-8"
        />

        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-50 text-4xl font-extrabold text-yellow-700">
          404
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Página em construção
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Esta parte do portal ainda não está disponível. Estamos trabalhando pra
          trazer ela em breve.
        </p>

        <div className="mt-8 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <FiArrowLeft size={16} />
            Voltar
          </button>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-yellow-400 px-5 py-2.5 text-sm font-bold text-gray-900 hover:bg-yellow-300 transition-colors"
          >
            <FiHome size={16} />
            Ir para o Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
