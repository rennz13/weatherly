import { Bell, CloudSun, Mail, MapPinned } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer({ links }) {
  return (
    <footer className="border-t border-white/40 bg-white/70 py-10 backdrop-blur-xl dark:border-white/10 dark:bg-[#081027]/75">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2 md:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Weatherly
          </p>
          <p className="mt-3 max-w-sm text-sm text-slate-600 dark:text-slate-300">
            Premium weather intelligence crafted for smooth planning and calm
            daily decisions.
          </p>
        </div>

        <div>
          <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Navigation
          </p>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {links.map((link) => (
              <li key={link.href}>
                <Link className="transition hover:text-sky-500" to={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Data
          </p>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            Data source placeholder: Weather API integration will be connected
            in a future backend release.
          </p>
        </div>

        <div>
          <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Connect
          </p>
          <div className="mt-3 flex items-center gap-2">
            {[
              { id: 'alerts', Icon: Bell },
              { id: 'updates', Icon: Mail },
              { id: 'maps', Icon: MapPinned },
              { id: 'weather', Icon: CloudSun },
            ].map(({ id, Icon }) => (
              <button
                key={id}
                type="button"
                className="rounded-full border border-white/60 bg-white/70 p-2 text-slate-600 transition hover:scale-105 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                aria-label="Social link placeholder"
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-7xl px-4 text-xs text-slate-500 dark:text-slate-400 md:px-6 lg:px-8">
        © {new Date().getFullYear()} Weatherly. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
