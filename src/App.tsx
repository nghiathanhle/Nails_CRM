import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import SignInPage from './routes/auth/sign-in'
import AuthCallbackPage from './routes/auth/callback'
import DashboardPage from './routes/dashboard'
import ProtectedRoute from './routes/protected-route'
import PricingPage from './routes/pricing'
import CalendarPage from './routes/calendar'
import CustomersPage from './routes/customers'
import ChatPage from './routes/chat'
import MePage from './routes/me'
import MainLayout from './components/layout/main-layout'
import { useAuthStore } from './store/auth-store'

function App() {
  const { session } = useAuthStore()

  const router = createBrowserRouter([
    {
      path: '/',
      element: session ? <Navigate to="/dashboard" /> : <Navigate to="/auth/sign-in" />,
    },
    {
      path: '/auth/sign-in',
      element: <SignInPage />,
    },
    {
      path: '/auth/callback',
      element: <AuthCallbackPage />,
    },
    {
      element: <ProtectedRoute />,
      children: [
        {
          element: <MainLayout />,
          children: [
            { path: '/dashboard', element: <DashboardPage /> },
            { path: '/pricing', element: <PricingPage /> },
            { path: '/calendar', element: <CalendarPage /> },
            { path: '/customers', element: <CustomersPage /> },
            { path: '/chat', element: <ChatPage /> },
            { path: '/me', element: <MePage /> },
          ],
        },
      ],
    },
  ])

  return <RouterProvider router={router} />
}

export default App
