'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { FiMenu } from 'react-icons/fi'
import { getUser } from '@/lib/auth'
import { NotificationBell } from './notification-bell'
import { ProfileDropdown } from './profile-dropdown'

export function Header() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    setUser(getUser())
  }, [])

  return (
    <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 hover:bg-gray-100 rounded-lg">
          <FiMenu size={20} />
        </button>
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-yellow-500">M</span>
          <span className="hidden md:inline font-bold text-gray-900">ovibank</span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-900 hover:border-gray-300 transition-colors">
          <option>{user?.establishment?.brandName || 'DATTAS'}</option>
        </select>
      </div>

      <div className="flex items-center gap-4">
        <NotificationBell count={0} />
        <ProfileDropdown />
      </div>
    </header>
  )
}
