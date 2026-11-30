import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { selectToken } from '../rtk/authSlice'
import { useAppSelector } from '../rtk/hooks'
import { ROUTES } from './paths'

export default function PrivateRoute() {
  const token = useAppSelector(selectToken)
  const location = useLocation()

  if (!token) {
    return <Navigate to={ROUTES.login} replace state={{ from: location }} />
  }

  return <Outlet />
}