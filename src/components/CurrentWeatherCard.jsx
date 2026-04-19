import { motion } from 'framer-motion'
import { ThermometerSun } from 'lucide-react'
import { useWeatherPreferences } from '../context/WeatherPreferencesContext'
import WeatherIcon from './WeatherIcon'

function CurrentWeatherCard({ weather }) {
  const { formatTemperature, formatLocalTime } = useWeatherPreferences()

  return (
    <div className="glass-card relative overflow-hidden p-6 md:p-8">
      <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-amber-300/25 blur-3xl dark:bg-cyan-400/15" />
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-slate-500 dark:text-slate-300">
            {weather.city}, {weather.country}
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {formatLocalTime(weather.localTime)}
          </p>
          <div className="mt-5 flex items-end gap-3">
            <p className="font-display text-6xl font-semibold leading-none text-slate-900 dark:text-slate-50 md:text-7xl">
              {formatTemperature(weather.temperature)}
            </p>
            <p className="pb-2 text-base text-slate-600 dark:text-slate-200">
              {weather.condition}
            </p>
          </div>
          <p className="mt-4 max-w-lg text-sm text-slate-600 dark:text-slate-200 md:text-base">
            {weather.summary}
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-white/50 bg-white/50 p-4 dark:border-white/10 dark:bg-white/5">
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.8, repeat: Number.POSITIVE_INFINITY }}
            className="mx-auto rounded-full bg-white/75 p-4 text-amber-500 shadow-lg dark:bg-white/10 dark:text-sky-200"
          >
            <WeatherIcon
              icon={weather.icon}
              className="h-12 w-12 md:h-14 md:w-14"
            />
          </motion.div>

          <div className="mt-5 grid gap-3 text-sm md:grid-cols-2">
            <div className="rounded-xl bg-white/65 p-3 dark:bg-white/5">
              <p className="text-slate-500 dark:text-slate-300">High / Low</p>
              <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                {formatTemperature(weather.high)} / {formatTemperature(weather.low)}
              </p>
            </div>
            <div className="rounded-xl bg-white/65 p-3 dark:bg-white/5">
              <p className="text-slate-500 dark:text-slate-300">Feels Like</p>
              <p className="mt-1 inline-flex items-center gap-1 font-medium text-slate-900 dark:text-slate-100">
                <ThermometerSun className="h-4 w-4" />
                {formatTemperature(weather.feelsLike)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CurrentWeatherCard
