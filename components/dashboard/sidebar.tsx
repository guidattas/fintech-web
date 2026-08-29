'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import {
  FiHome,
  FiList,
  FiCreditCard,
  FiArrowUpRight,
  FiTrendingUp,
  FiHelpCircle,
  FiBox,
  FiFileText,
  FiX,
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

interface SidebarProps {
  mobileOpen?: boolean
  onCloseMobile?: () => void
}

export function Sidebar({ mobileOpen = false, onCloseMobile }: SidebarProps = {}) {
  const pathname = usePathname()

  // Lock scroll while mobile drawer is open
  useEffect(() => {
    if (typeof document === 'undefined') return
    if (mobileOpen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
  }, [mobileOpen])

  // Close on route change
  useEffect(() => {
    if (mobileOpen && onCloseMobile) onCloseMobile()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  const nav = (
    <nav className="flex flex-1 flex-col gap-1">
      {links.map(({ href, label, icon: Icon, children }) => {
        const isParentActive =
          pathname === href || pathname.startsWith(href + '/')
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
  )

  const portalBadge = (
    <div className="mb-8">
      <button className="w-full rounded-lg bg-yellow-500 py-3 text-center font-bold text-white transition-colors hover:bg-yellow-600">
        Portal
      </button>
    </div>
  )

  return (
    <>
      {/* Desktop */}
      <aside className="hidden w-64 shrink-0 flex-col overflow-y-auto border-r border-gray-200 bg-white p-6 md:flex">
        {portalBadge}
        {nav}
      </aside>

      {/* Mobile drawer overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity md:hidden ${
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onCloseMobile}
        aria-hidden={!mobileOpen}
      />

      {/* Mobile drawer panel */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col overflow-y-auto border-r border-gray-200 bg-white p-6 shadow-xl transition-transform duration-200 md:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileOpen}
      >
        <div className="mb-4 flex items-center justify-end">
          <button
            onClick={onCloseMobile}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Fechar menu"
          >
            <FiX size={20} />
          </button>
        </div>
        {portalBadge}
        {nav}
      </aside>
    </>
  )
}
