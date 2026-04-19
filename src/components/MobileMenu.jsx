import { AnimatePresence, motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import logoImage from '../assets/images/logo.png'

function MobileMenu({ open, links, onClose, onThemeToggle, isDark }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm lg:hidden"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 24, stiffness: 220 }}
            className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col border-l border-white/20 bg-white/85 p-5 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-[#0a142e]/90"
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="inline-flex items-center gap-2">
                <img
                  src={logoImage}
                  alt="Weatherly logo"
                  className="h-8 w-8 rounded-lg object-cover"
                />
                <p className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                  Weatherly
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-slate-300/80 p-2 text-slate-600 transition hover:bg-white dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mb-4">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search city..."
                className="w-full rounded-2xl border border-white/60 bg-white/65 py-3 pl-9 pr-3 text-sm text-slate-700 outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              />
            </div>

            <nav className="flex flex-col gap-2">
              {links.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2 text-sm font-medium transition ${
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

            <button
              type="button"
              onClick={onThemeToggle}
              className="mt-auto rounded-2xl border border-white/60 bg-white/65 px-4 py-3 text-sm font-medium text-slate-700 transition hover:scale-[1.01] hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
            >
              Switch to {isDark ? 'Light' : 'Dark'} Mode
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu
