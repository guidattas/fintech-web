'use client'

import { authApi } from '@/lib/api'
import { setToken, setUser } from '@/lib/auth'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import {
  FiAlertCircle,
  FiArrowRight,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiShield,
  FiZap,
  FiTrendingUp,
} from 'react-icons/fi'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await authApi.login(email, password)
      const data = response.data

      const token = data.accessToken || (data as { token?: string }).token
      if (!token) {
        setError('Token não recebido do servidor')
        setLoading(false)
        return
      }

      setToken(token)
      if (data.user) setUser(data.user)

      router.push('/dashboard')
    } catch (err: unknown) {
      const axiosErr = err as {
        response?: { data?: { message?: string | string[] } }
      }
      const msg = axiosErr?.response?.data?.message ?? 'Erro ao autenticar'
      const errorMsg = Array.isArray(msg) ? msg.join(', ') : String(msg)
      setError(errorMsg)
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-[#F7F7F5]">
      {/* Left — Brand panel */}
      <aside
        className="relative hidden flex-1 flex-col justify-between overflow-hidden p-12 lg:flex"
        style={{ background: 'linear-gradient(135deg, #111827 0%, #1F2937 100%)' }}
      >
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96"
          style={{
            background:
              'radial-gradient(circle, rgba(244,180,0,0.25) 0%, rgba(244,180,0,0) 65%)',
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96"
          style={{
            background:
              'radial-gradient(circle, rgba(244,180,0,0.12) 0%, rgba(244,180,0,0) 65%)',
          }}
        />

        <div className="relative">
          <Image
            src="/movibank-logo.svg"
            alt="Movibank"
            width={160}
            height={38}
            priority
            className="brightness-0 invert"
          />
        </div>

        <div className="relative space-y-8">
          <div>
            <h1 className="text-4xl xl:text-5xl font-bold leading-[1.1] tracking-tight text-white">
              Gestão financeira
              <br />
              <span
                className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent"
              >
                premium para seu negócio
              </span>
            </h1>
            <p className="mt-4 max-w-md text-base text-gray-400">
              Controle transações, PIX, cobranças e vendas em tempo real. Tudo
              integrado em um único painel.
            </p>
          </div>

          <ul className="grid max-w-md gap-3 text-sm text-gray-300">
            <li className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-yellow-400/10 text-yellow-400">
                <FiZap size={16} />
              </span>
              PIX instantâneo com repasse D+0
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-yellow-400/10 text-yellow-400">
                <FiTrendingUp size={16} />
              </span>
              Dashboard com progressão de vendas em tempo real
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-yellow-400/10 text-yellow-400">
                <FiShield size={16} />
              </span>
              Integração direta com a Paytime
            </li>
          </ul>
        </div>

        <p className="relative text-xs text-gray-500">
          © 2026 Movibank · Fintech Solutions
        </p>
      </aside>

      {/* Right — Form */}
      <main className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          {/* Mobile logo */}
          <div className="mb-10 flex justify-center lg:hidden">
            <Image
              src="/movibank-logo.svg"
              alt="Movibank"
              width={148}
              height={34}
              priority
            />
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Bem-vindo
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Entre com o e-mail e senha do representante do estabelecimento.
            </p>
          </div>
          {/* aviso institucional abaixo do formulário */}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500"
              >
                E-mail do estabelecimento
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                  <FiMail size={16} />
                </span>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="seu@empresa.com.br"
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/15"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold uppercase tracking-wider text-gray-500"
                >
                  Senha
                </label>
              </div>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                  <FiLock size={16} />
                </span>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-11 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 transition-colors hover:text-gray-600"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2.5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
                <FiAlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 py-3 text-sm font-bold text-gray-900 shadow-sm transition-all hover:bg-yellow-300 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-gray-900/30 border-t-gray-900" />
                  Autenticando...
                </>
              ) : (
                <>
                  Entrar
                  <FiArrowRight size={16} strokeWidth={2.5} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 rounded-xl border border-gray-100 bg-white px-4 py-3">
            <p className="flex items-center gap-2 text-xs text-gray-500">
              <FiShield size={13} className="shrink-0 text-yellow-600" />
              Acesso restrito a estabelecimentos aprovados. Conexão segura via
              HTTPS.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
