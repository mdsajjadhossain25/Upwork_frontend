import type { ReactNode } from 'react'
import { Outlet } from 'react-router-dom'
import { MobileNav, Sidebar, Topbar } from '@/components/layout'

export function MarketingLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen">{children}</div>
}

export function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <Topbar />
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-6">
          <Outlet />
        </main>
      </div>
      <MobileNav />
    </div>
  )
}
