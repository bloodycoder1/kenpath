import { useTheme } from '../contextapi/ThemeContext'

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="cursor-pointer rounded-md border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700"
    >
      {isDark ? 'Light mode' : 'Dark mode'}
    </button>
  )
}
