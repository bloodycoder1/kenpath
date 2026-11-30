import { createContext, use } from 'react'

export interface ThemeValue {
  isDark: boolean
  toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeValue | null>(null)

export function useTheme() {
  const theme = use(ThemeContext)
  if (!theme) throw new Error('useTheme must be used inside ThemeProvider')
  return theme
}
