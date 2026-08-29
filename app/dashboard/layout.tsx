'use client'

import { useState } from 'react'
import { AuthGuard } from '@/components/auth-guard'
import { RealtimeProvider } from '@/components/realtime-provider'
import { Sidebar } from '@/components/dashboard/sidebar'
import { Header } from '@/components/dashboard/header'
import { FinancialSidebar } from '@/components/dashboard/financial-sidebar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <AuthGuard>
      <RealtimeProvider>
        <div className="flex flex-col min-h-screen bg-[#F7F7F5]">
          <Header onMobileMenuClick={() => setMobileNavOpen(true)} />

          <div className="flex flex-1 overflow-hidden">
            <Sidebar
              mobileOpen={mobileNavOpen}
              onCloseMobile={() => setMobileNavOpen(false)}
            />

            <main className="flex-1 overflow-auto">
              <div className="mx-auto max-w-6xl p-6 lg:px-10 lg:py-8">
                {children}
              </div>
            </main>

            <FinancialSidebar />
          </div>
        </div>
      </RealtimeProvider>
    </AuthGuard>
  )
}
