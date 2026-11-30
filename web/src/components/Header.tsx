import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="mb-6 flex items-center justify-between gap-3">
      <h1 className="text-2xl font-bold text-teal-700 dark:text-teal-400">Sweety</h1>
      <ThemeToggle />
    </header>
  )
}
