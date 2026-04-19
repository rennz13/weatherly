import { motion } from 'framer-motion'
import { useWeatherPreferences } from '../context/WeatherPreferencesContext'
import WeatherIcon from './WeatherIcon'

function HourlyForecastSlider({ hourlyForecast }) {
  const { formatTemperature } = useWeatherPreferences()

  return (
    <div className="no-scrollbar snap-x snap-mandatory flex gap-3 overflow-x-auto pb-2">
      {hourlyForecast.map((hour) => (
        <motion.article
          key={hour.time}
          whileHover={{ y: -4 }}
          className="glass-card min-w-[132px] snap-start flex-1 p-4 text-center sm:min-w-[142px]"
        >
          <p className="text-sm font-medium text-slate-700 dark:text-slate-100">
            {hour.time}
          </p>
          <div className="mx-auto mt-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-slate-800 dark:bg-white/10 dark:text-slate-100">
            <WeatherIcon icon={hour.icon} className="h-5 w-5" />
          </div>
          <p className="mt-3 font-display text-2xl font-semibold text-slate-900 dark:text-slate-50">
            {formatTemperature(hour.temp)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-300">
            Rain {hour.rain}%
          </p>
        </motion.article>
      ))}
    </div>
  )
}

export default HourlyForecastSlider
