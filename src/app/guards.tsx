import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@/lib/stores/authStore'
import { ROUTES } from '@/lib/utils/constants'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const token = useAuthStore((state) => state.accessToken)

  if (!token) {
    return <Navigate to={ROUTES.login} replace />
  }

  return <>{children}</>
}
