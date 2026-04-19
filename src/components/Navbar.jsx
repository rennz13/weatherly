import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Search, Sun } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logoImage from '../assets/images/logo.png'
import MobileMenu from './MobileMenu'

function Navbar({ links, isDark, onThemeToggle }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/40 bg-white/65 backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-[#070d1f]/70">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white"
          >
            <img
              src={logoImage}
              alt="Weatherly logo"
              className="h-9 w-9 rounded-lg object-cover"
            />
            <span>Weatherly</span>
          </Link>

          <nav className="ml-8 hidden items-center gap-2 lg:flex">
            {links.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                      : 'text-slate-700 hover:bg-slate-900/5 dark:text-slate-200 dark:hover:bg-white/10'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto hidden items-center gap-2 lg:flex">
            <button
              type="button"
              className="group inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-4 py-2 text-sm text-slate-600 transition hover:scale-[1.02] hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
              aria-label="Search city"
            >
              <Search className="h-4 w-4 text-slate-400 transition group-hover:text-slate-600 dark:group-hover:text-slate-200" />
              Search
            </button>
            <button
              type="button"
              onClick={onThemeToggle}
              className="rounded-full border border-white/60 bg-white/70 p-2.5 text-slate-700 transition hover:scale-[1.03] hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? 'dark' : 'light'}
                  initial={{ opacity: 0, rotate: -20, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 20, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="block"
                >
                  {isDark ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="ml-auto rounded-full border border-white/60 bg-white/70 p-2.5 text-slate-700 transition hover:bg-white lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
            aria-label="Open menu"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        links={links}
        onClose={() => setMenuOpen(false)}
        onThemeToggle={onThemeToggle}
        isDark={isDark}
      />
    </>
  )
}

export default Navbar
