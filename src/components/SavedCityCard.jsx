import { motion } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import { useWeatherPreferences } from '../context/WeatherPreferencesContext'
import WeatherIcon from './WeatherIcon'

function SavedCityCard({ city, showRemove = false, onRemove, onClick }) {
  const { formatTemperature } = useWeatherPreferences()
  const isInteractive = Boolean(onClick)

  return (
    <motion.article
      whileHover={{ y: -5 }}
      onClick={onClick}
      className={`glass-card w-full p-4 text-left ${
        isInteractive ? 'cursor-pointer' : ''
      }`}
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onKeyDown={(event) => {
        if ((event.key === 'Enter' || event.key === ' ') && isInteractive) {
          event.preventDefault()
          onClick()
        }
      }}
      aria-label={isInteractive ? `Open weather for ${city.city}` : undefined}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            {city.city}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
            {city.summary}
          </p>
        </div>
        <div className="rounded-full bg-white/70 p-2 text-slate-800 dark:bg-white/10 dark:text-slate-100">
          <WeatherIcon icon={city.icon} className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <p className="font-display text-4xl font-semibold leading-none text-slate-900 dark:text-slate-50">
          {formatTemperature(city.temp)}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          H {formatTemperature(city.high)} / L {formatTemperature(city.low)}
        </p>
      </div>

      {showRemove && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onRemove(city.city)
          }}
          className="mt-4 inline-flex items-center gap-1 rounded-xl border border-red-300/50 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/70 dark:border-red-400/30 dark:bg-red-500/10 dark:text-red-300 dark:hover:bg-red-500/15"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Remove
        </button>
      )}
    </motion.article>
  )
}

export default SavedCityCard
