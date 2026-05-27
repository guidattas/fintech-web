'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { clearToken, getUser } from '@/lib/auth'

export function Header() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    setUser(getUser())
  }, [])

  const handleLogout = () => {
    clearToken()
    router.replace('/login')
  }

  return (
    <header className="h-16 border-b border-[var(--border-medium)] bg-[var(--bg-darkest)] flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="font-bold text-white">
          Movibank
        </Link>
        {user?.establishment && (
          <span className="text-sm text-[var(--text-secondary)]">
            {user.establishment.brandName}
          </span>
        )}
      </div>

      <div className="flex items-center gap-4">
        {user && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-[var(--text-secondary)]">{user.name}</span>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 text-sm bg-red-600/20 text-red-400 rounded hover:bg-red-600/30 transition-colors"
            >
              Sair
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
