'use client'

import { authApi } from '@/lib/api'
import { setToken, setUser } from '@/lib/auth'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { FiCreditCard } from 'react-icons/fi'

export default function LoginPage() {
  const router = useRouter()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (mode === 'register') {
        await authApi.register(name, email, password)
      }

      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Falha ao fazer login')
        return
      }

      setToken(data.token)
      if (data.user) setUser(data.user)
      router.push('/dashboard')
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string | string[] } } })
          ?.response?.data?.message ?? 'Erro ao autenticar'
      setError(Array.isArray(msg) ? msg.join(', ') : String(msg))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen">
      <div className="hidden flex-1 flex-col justify-between bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-12 lg:flex">
        <div className="flex items-center gap-3 text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
            <FiCreditCard size={22} />
          </div>
          <span className="text-xl font-semibold">Fintech</span>
        </div>
        <div>
          <h1 className="text-4xl font-bold leading-tight text-white">
            Sua conta digital
            <br />
            <span className="text-emerald-400">simples e segura</span>
          </h1>
          <p className="mt-4 max-w-md text-slate-400">
            Acompanhe saldo, extrato e PIX em tempo real — tudo em um só lugar.
          </p>
        </div>
        <p className="text-sm text-slate-600">© Fintech Project</p>
      </div>

      <div className="flex flex-1 flex-col justify-center bg-slate-950 px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-2 text-white">
              <FiCreditCard className="text-emerald-400" size={24} />
              <span className="text-lg font-semibold">Fintech</span>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white">
            {mode === 'login' ? 'Entrar' : 'Criar conta'}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {mode === 'login'
              ? 'Acesse seu dashboard financeiro'
              : 'Cadastre-se e ganhe sua carteira digital'}
          </p>

          <div className="mt-6 flex gap-2 rounded-lg bg-slate-900 p-1">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${
                mode === 'login'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${
                mode === 'register'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Cadastro
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div>
                <label className="mb-1.5 block text-sm text-slate-400">
                  Nome
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white outline-none focus:border-emerald-500"
                  placeholder="Seu nome"
                />
              </div>
            )}
            <div>
              <label className="mb-1.5 block text-sm text-slate-400">
                E-mail
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white outline-none focus:border-emerald-500"
                placeholder="voce@email.com"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-slate-400">
                Senha
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white outline-none focus:border-emerald-500"
                placeholder="••••••"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-emerald-600 py-3 font-medium text-white transition-colors hover:bg-emerald-500 disabled:opacity-50"
            >
              {loading
                ? 'Aguarde...'
                : mode === 'login'
                  ? 'Entrar'
                  : 'Criar conta'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
