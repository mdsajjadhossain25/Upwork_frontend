import { Bell, LogOut, Menu } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useUiStore } from '@/lib/stores/uiStore'
import { useAuthStore } from '@/lib/stores/authStore'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/lib/utils/constants'

export function Topbar() {
  const navigate = useNavigate()
  const toggleSidebar = useUiStore((state) => state.toggleSidebar)
  const logoutFromServer = useAuthStore((state) => state.logoutFromServer)

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur md:px-6">
      <Button variant="ghost" size="sm" onClick={toggleSidebar} className="md:hidden" aria-label="Toggle navigation menu">
        <Menu className="h-5 w-5" />
      </Button>
      <div className="ml-auto flex items-center gap-1">
        <Button variant="ghost" size="sm" aria-label="Open notifications">
          <Bell className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Log out"
          onClick={async () => {
            try {
              await logoutFromServer()
              toast.success('Logged out')
            } catch {
              toast.error('Logout failed, local session cleared')
            } finally {
              navigate(ROUTES.login, { replace: true })
            }
          }}
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  )
}
