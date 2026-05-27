'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  FiCreditCard,
  FiHome,
  FiList,
  FiLogOut,
  FiSettings,
  FiZap,
} from 'react-icons/fi'
import { clearToken } from '@/lib/auth'

const links = [
  { href: '/dashboard', label: 'Início', icon: FiHome },
  { href: '/dashboard/wallet', label: 'Carteira', icon: FiCreditCard },
  { href: '/dashboard/transactions', label: 'Transações', icon: FiList },
  { href: '/dashboard/pix', label: 'PIX', icon: FiZap },
  { href: '/dashboard/settings', label: 'Configurações', icon: FiSettings },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  function logout() {
    clearToken()
    router.push('/login')
  }

  return (
    <aside className="flex w-64 flex-col border-r border-[var(--border-medium)] bg-[var(--bg-darkest)] p-6">
      {/* Logo and Badge */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--primary-yellow)] text-sm font-bold text-[var(--bg-darkest)]">
            M
          </div>
          <span className="text-lg font-semibold text-[var(--text-primary)]">
            MOVIBANK
          </span>
        </div>
        <div className="inline-block rounded-full bg-[var(--primary-yellow)] px-3 py-1 text-xs font-bold text-[var(--bg-darkest)]">
          SANDBOX
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href ||
            (href !== '/dashboard' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-[var(--primary-yellow)] text-[var(--bg-darkest)] font-semibold'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-medium)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Logout Button */}
      <button
        type="button"
        onClick={logout}
        className="mt-6 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-400 transition-colors hover:bg-[var(--bg-medium)]"
      >
        <FiLogOut size={18} />
        Sair
      </button>
    </aside>
  )
}
