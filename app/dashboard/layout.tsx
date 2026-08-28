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
        <div className="flex flex-col min-h-screen bg-[#F7F7F5]">
          {/* Header */}
          <Header />

          {/* Main Layout: Sidebar + Content + Financial Sidebar */}
          <div className="flex flex-1 overflow-hidden">
            {/* Left Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
              <div className="mx-auto max-w-6xl p-6 lg:px-10 lg:py-8">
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
