'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  FiHome,
  FiList,
  FiCreditCard,
  FiArrowUpRight,
  FiTrendingUp,
  FiHelpCircle,
  FiBox,
  FiFileText,
  FiSend,
  FiRepeat,
} from 'react-icons/fi'

type NavItem = {
  href: string
  label: string
  icon: React.ComponentType<{ size?: number }>
  children?: { href: string; label: string }[]
}

const links: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: FiHome },
  { href: '/dashboard/cobrancas', label: 'Cobranças', icon: FiList },
  { href: '/dashboard/pagamentos', label: 'Pagamentos', icon: FiCreditCard },
  { href: '/dashboard/vendas', label: 'Vendas', icon: FiTrendingUp },
  {
    href: '/dashboard/transferencias',
    label: 'Transferências',
    icon: FiArrowUpRight,
    children: [
      { href: '/dashboard/transferencias', label: 'Histórico' },
      { href: '/dashboard/extrato', label: 'Extrato' },
      { href: '/dashboard/pix-out', label: 'PIX OUT' },
      { href: '/dashboard/ted-out', label: 'TED OUT' },
    ],
  },
  { href: '/dashboard/simulacao', label: 'Simulação', icon: FiFileText },
  { href: '/dashboard/relatorios', label: 'Relatórios', icon: FiTrendingUp },
  { href: '/dashboard/solicitacoes', label: 'Solicitações', icon: FiHelpCircle },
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
        {links.map(({ href, label, icon: Icon, children }) => {
          const isParentActive =
            pathname === href || pathname.startsWith(href + '/')
          const isExactActive = pathname === href

          return (
            <div key={href}>
              <Link
                href={href}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  isParentActive
                    ? 'bg-yellow-500 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon size={18} />
                {label}
              </Link>

              {/* Sub-items */}
              {children && isParentActive && (
                <div className="ml-6 mt-1 flex flex-col gap-0.5">
                  {children.map((child) => {
                    const childActive = pathname === child.href
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`flex items-center gap-2 rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                          childActive
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            childActive ? 'bg-yellow-500' : 'bg-gray-400'
                          }`}
                        />
                        {child.label}
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>
    </aside>
  )
}
