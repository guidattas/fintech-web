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
  return (
    <AuthGuard>
      <RealtimeProvider>
        <div className="flex flex-col min-h-screen bg-[var(--bg-darkest)]">
          {/* Header */}
          <Header />

          {/* Main Layout: Sidebar + Content + Financial Sidebar */}
          <div className="flex flex-1 overflow-hidden">
            {/* Left Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
              <div className="max-w-7xl mx-auto p-6 lg:p-8">
                {children}
              </div>
            </main>

            {/* Right Financial Sidebar */}
            <FinancialSidebar />
          </div>
        </div>
      </RealtimeProvider>
    </AuthGuard>
  )
}
