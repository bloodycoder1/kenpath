import Header from './components/Header'
import AuthPage from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import { selectToken } from './rtk/authSlice'
import { useAppSelector } from './rtk/hooks'

const App = () => {
  const token = useAppSelector(selectToken)

  return (
    <main className="mx-auto max-w-3xl p-4">
      <Header />
      {token ? <DashboardPage /> : <AuthPage />}
    </main>
  )
}

export default App
