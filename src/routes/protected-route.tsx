import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/store/auth-store'

export default function ProtectedRoute() {
  const { session } = useAuthStore()

  if (!session) {
    return <Navigate to="/auth/sign-in" replace />
  }

  return <Outlet />
}