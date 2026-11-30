import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { selectToken } from '../rtk/authSlice'
import { useAppSelector } from '../rtk/hooks'
import { ROUTES } from './paths'

interface FromState {
  from?: { pathname?: string }
}

export default function PublicRoute() {
  const token = useAppSelector(selectToken)
  const location = useLocation()
  const from = (location.state as FromState | null)?.from?.pathname ?? ROUTES.home

  if (token) {
    return <Navigate to={from} replace />
  }

  return <Outlet />
}