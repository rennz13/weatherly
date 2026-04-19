import { useEffect, useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Forecast', href: '/forecast' },
  { label: 'Maps', href: '/maps' },
  { label: 'Saved Cities', href: '/saved-cities' },
  { label: 'About', href: '/about' },
]

function getInitialTheme() {
  const saved = localStorage.getItem('weatherly-theme')
  if (saved) {
    return saved
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function AppLayout() {
  const [theme, setTheme] = useState(getInitialTheme)
  const isDark = theme === 'dark'

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('weatherly-theme', theme)
  }, [isDark, theme])

  const navProps = useMemo(
    () => ({
      links: navLinks,
      isDark,
      onThemeToggle: () =>
        setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
    }),
    [isDark],
  )

  return (
    <div className="relative min-h-screen bg-slate-100 text-slate-900 transition-colors duration-300 dark:bg-[#070d1f] dark:text-slate-100">
      <Navbar {...navProps} />
      <Outlet />
      <Footer links={navLinks} />
    </div>
  )
}

export default AppLayout
