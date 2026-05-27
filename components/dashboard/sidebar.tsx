'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  FiHome,
  FiList,
  FiZap,
  FiCreditCard,
  FiArrowUpRight,
  FiTrendingUp,
  FiHelpCircle,
  FiBox,
} from 'react-icons/fi'

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: FiHome },
  { href: '/dashboard/cobrancas', label: 'Cobranças', icon: FiList },
  { href: '/dashboard/pagamentos', label: 'Pagamentos', icon: FiCreditCard },
  { href: '/dashboard/vendas', label: 'Vendas', icon: FiTrendingUp },
  { href: '/dashboard/transferencias', label: 'Transferências', icon: FiArrowUpRight },
  { href: '/dashboard/relatorios', label: 'Relatórios', icon: FiTrendingUp },
  { href: '/dashboard/solicita coes', label: 'Solicitações', icon: FiHelpCircle },
  { href: '/dashboard/estabelecimento', label: 'Estabelecimento', icon: FiBox },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-gray-200 bg-white p-6 overflow-y-auto">
      {/* Logo and Badge */}
      <div className="mb-8">
        <button className="w-full text-center py-3 bg-yellow-500 text-white font-bold rounded-lg hover:bg-yellow-600 transition-colors">
          Portal
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                active
                  ? 'bg-yellow-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
