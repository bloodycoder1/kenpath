import { createBrowserRouter, Navigate } from 'react-router-dom'
import AuthPage from '../pages/AuthPage'
import DashboardPage from '../pages/DashboardPage'
import AppLayout from './AppLayout'
import PrivateRoute from './PrivateRoute'
import PublicRoute from './PublicRoute'
import { ROUTES } from './paths'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        element: <PublicRoute />,
        children: [{ path: ROUTES.login, element: <AuthPage /> }],
      },
      {
        element: <PrivateRoute />,
        children: [{ path: ROUTES.home, element: <DashboardPage /> }],
      },
    ],
  },
  { path: '*', element: <Navigate to={ROUTES.home} replace /> },
])