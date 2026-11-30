import { useEffect, useState, type ReactNode } from 'react'
import { ThemeContext } from './ThemeContext'

// We are checking the default or we are also checking the system settings
function startsDark() {
  const saved = localStorage.getItem('theme')
  if (saved) return saved === 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(startsDark)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  function toggleTheme() {
    localStorage.setItem('theme', isDark ? 'light' : 'dark')
    setIsDark(!isDark)
  }

  return <ThemeContext value={{ isDark, toggleTheme }}>{children}</ThemeContext>
}
