import { loggedOut, selectName, selectToken } from '../rtk/authSlice'
import { useAppDispatch, useAppSelector } from '../rtk/hooks'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const dispatch = useAppDispatch()
  const token = useAppSelector(selectToken)
  const name = useAppSelector(selectName)

  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-bold text-teal-700 dark:text-teal-400">Sweety</h1>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        {(token) && (
          <>
            <span>Hi, {(name as string | null) }</span>
            <button className="btn btn-secondary" onClick={() => dispatch(loggedOut())}>
              Log out
            </button>
          </>
        )}
      </div>
    </header>
  )
}
