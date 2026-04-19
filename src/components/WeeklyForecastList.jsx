import { motion } from 'framer-motion'
import { useWeatherPreferences } from '../context/WeatherPreferencesContext'
import WeatherIcon from './WeatherIcon'

function WeeklyForecastList({ dailyForecast }) {
  const { formatTemperature } = useWeatherPreferences()

  return (
    <div className="space-y-3">
      {dailyForecast.map((day) => (
        <motion.article
          key={`${day.day}-${day.text}`}
          whileHover={{ x: 3 }}
          className="glass-card grid items-center gap-3 px-4 py-3 text-sm md:grid-cols-[120px_1fr_130px_110px]"
        >
          <p className="font-medium text-slate-700 dark:text-slate-100">{day.day}</p>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-200">
            <WeatherIcon icon={day.icon} className="h-5 w-5" />
            <span>{day.text}</span>
          </div>
          <p className="text-slate-700 dark:text-slate-100">
            {formatTemperature(day.min)} / {formatTemperature(day.max)}
          </p>
          <p className="text-slate-500 dark:text-slate-300">Rain {day.rainChance}%</p>
        </motion.article>
      ))}
    </div>
  )
}

export default WeeklyForecastList
