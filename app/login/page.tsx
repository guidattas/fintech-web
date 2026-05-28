'use client'

import { authApi } from '@/lib/api'
import { setToken, setUser } from '@/lib/auth'
import { MOVIBANK_COLORS } from '@/lib/movibank-colors'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await authApi.login(email, password)
      const data = response.data

      const token = data.accessToken || (data as any).token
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
      const msg =
        axiosErr?.response?.data?.message ?? 'Erro ao autenticar'
      const errorMsg = Array.isArray(msg) ? msg.join(', ') : String(msg)
      setError(errorMsg)
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Left side - Brand */}
      <div
        className="hidden flex-1 flex-col justify-between p-12 lg:flex"
        style={{
          background: `linear-gradient(135deg, ${MOVIBANK_COLORS.bg.darkest} 0%, ${MOVIBANK_COLORS.bg.dark} 100%)`,
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl font-bold text-white text-lg"
            style={{ backgroundColor: MOVIBANK_COLORS.primary.yellow }}
          >
            M
          </div>
          <span
            className="text-xl font-bold"
            style={{ color: MOVIBANK_COLORS.text.primary }}
          >
            Movibank
          </span>
        </div>

        <div>
          <h1
            className="text-5xl font-bold leading-tight mb-4"
            style={{ color: MOVIBANK_COLORS.text.primary }}
          >
            Gestão financeira
            <br />
            <span style={{ color: MOVIBANK_COLORS.primary.yellow }}>
              premium para seu negócio
            </span>
          </h1>
          <p
            className="mt-4 max-w-md text-lg"
            style={{ color: MOVIBANK_COLORS.text.secondary }}
          >
            Controle transações, PIX, cobranças e vendas em tempo real. Tudo
            integrado em um único painel.
          </p>
        </div>

        <p
          style={{ color: MOVIBANK_COLORS.text.tertiary }}
          className="text-sm"
        >
          © 2026 Movibank — Fintech Solutions
        </p>
      </div>

      {/* Right side - Login form */}
      <div
        className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12"
        style={{ backgroundColor: MOVIBANK_COLORS.bg.white }}
      >
        <div className="mx-auto w-full max-w-md">
          {/* Mobile logo */}
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-2">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-lg font-bold text-white text-sm"
                style={{ backgroundColor: MOVIBANK_COLORS.primary.yellow }}
              >
                M
              </div>
              <span
                className="text-lg font-bold"
                style={{ color: MOVIBANK_COLORS.text.primary }}
              >
                Movibank
              </span>
            </div>
          </div>

          {/* Title */}
          <h2
            className="text-3xl font-bold"
            style={{ color: MOVIBANK_COLORS.text.primary }}
          >
            Bem-vindo
          </h2>
          <p
            className="mt-2 text-sm"
            style={{ color: MOVIBANK_COLORS.text.tertiary }}
          >
            Informe o e-mail do seu estabelecimento para acessar o painel
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label
                className="mb-2 block text-sm font-medium"
                style={{ color: MOVIBANK_COLORS.text.secondary }}
              >
                E-mail do estabelecimento
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border px-4 py-3 outline-none transition-all duration-300"
                style={{
                  borderColor: MOVIBANK_COLORS.border.light,
                  backgroundColor: MOVIBANK_COLORS.bg.white,
                  color: MOVIBANK_COLORS.bg.darkest,
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor =
                    MOVIBANK_COLORS.primary.yellow
                  e.currentTarget.style.boxShadow = `0 0 0 3px ${MOVIBANK_COLORS.primary.yellowLight}20`
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor =
                    MOVIBANK_COLORS.border.light
                  e.currentTarget.style.boxShadow = 'none'
                }}
                placeholder="seu@empresa.com.br"
              />
            </div>

            <div>
              <label
                className="mb-2 block text-sm font-medium"
                style={{ color: MOVIBANK_COLORS.text.secondary }}
              >
                Senha
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-lg border px-4 py-3 outline-none transition-all duration-300"
                style={{
                  borderColor: MOVIBANK_COLORS.border.light,
                  backgroundColor: MOVIBANK_COLORS.bg.white,
                  color: MOVIBANK_COLORS.bg.darkest,
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor =
                    MOVIBANK_COLORS.primary.yellow
                  e.currentTarget.style.boxShadow = `0 0 0 3px ${MOVIBANK_COLORS.primary.yellowLight}20`
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor =
                    MOVIBANK_COLORS.border.light
                  e.currentTarget.style.boxShadow = 'none'
                }}
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div
                className="rounded-lg px-4 py-3 text-sm"
                style={{
                  backgroundColor: `${MOVIBANK_COLORS.status.error}15`,
                  color: MOVIBANK_COLORS.status.error,
                  borderLeft: `4px solid ${MOVIBANK_COLORS.status.error}`,
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg py-3 font-semibold transition-all duration-300 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                backgroundColor: MOVIBANK_COLORS.primary.yellow,
                color: MOVIBANK_COLORS.text.primary,
              }}
            >
              {loading ? 'Autenticando...' : 'Entrar'}
            </button>
          </form>

          <p
            className="mt-6 text-center text-xs"
            style={{ color: MOVIBANK_COLORS.text.tertiary }}
          >
            O acesso é validado automaticamente via Paytime.
            <br />
            Apenas e-mails de estabelecimentos aprovados podem acessar.
          </p>
        </div>
      </div>
    </div>
  )
}
