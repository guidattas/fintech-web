'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { FiMenu, FiChevronDown, FiHelpCircle } from 'react-icons/fi'
import { getUser } from '@/lib/auth'
import { NotificationBell } from './notification-bell'
import { ProfileDropdown } from './profile-dropdown'

interface UserWithEstablishment {
  id: string
  email: string
  name?: string
  establishment?: {
    brandName?: string
    document?: string
  }
}

interface HeaderProps {
  onMobileMenuClick?: () => void
}

export function Header({ onMobileMenuClick }: HeaderProps = {}) {
  const [user, setUser] = useState<UserWithEstablishment | null>(null)

  useEffect(() => {
    setUser(getUser<UserWithEstablishment>())
  }, [])

  const brandName = user?.establishment?.brandName || 'DATTAS'
  const doc = user?.establishment?.document
  const initial = brandName.charAt(0).toUpperCase()

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={onMobileMenuClick}
          className="rounded-lg p-2 hover:bg-gray-100 md:hidden"
          aria-label="Abrir menu"
        >
          <FiMenu size={20} />
        </button>
        <Link href="/dashboard" className="flex items-center">
          <Image
            src="/movibank-logo.svg"
            alt="Movibank"
            width={132}
            height={30}
            priority
          />
        </Link>
      </div>

      <button className="hidden md:flex items-center gap-2.5 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 hover:border-gray-300 transition-colors">
        <span
          className="flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold text-gray-900"
          style={{ background: 'linear-gradient(135deg, #F4B400 0%, #FCC84D 100%)' }}
        >
          {initial}
        </span>
        <span className="text-[13px] font-semibold text-gray-900">{brandName}</span>
        {doc && <span className="text-[11px] text-gray-500">CNPJ {doc}</span>}
        <FiChevronDown size={14} className="text-gray-400" />
      </button>

      <div className="flex items-center gap-2">
        <button
          className="hidden md:flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
          title="Ajuda"
        >
          <FiHelpCircle size={18} />
        </button>
        <NotificationBell count={0} />
        <div className="mx-1 h-6 w-px bg-gray-200" />
        <ProfileDropdown />
      </div>
    </header>
  )
}
