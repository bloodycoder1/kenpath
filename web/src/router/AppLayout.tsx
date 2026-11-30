import { Outlet } from 'react-router-dom'
import Header from '../components/Header'

// The header stays on every route; <Outlet /> is where the page renders.
export default function AppLayout() {
  return (
    <main className="mx-auto max-w-3xl p-4">
      <Header />
      <Outlet />
    </main>
  )
}