import { motion } from 'framer-motion'
import WeatherIcon from './WeatherIcon'

function AirQualityCard({ item }) {
  return (
    <motion.article whileHover={{ y: -4 }} className="glass-card p-5">
      <div className="flex items-center justify-between">
        <p className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
          {item.title}
        </p>
        <div className="rounded-full bg-white/65 p-2 text-slate-700 dark:bg-white/10 dark:text-slate-100">
          <WeatherIcon icon={item.icon} className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">
        {item.value}
      </p>
      <p className="mt-1 text-sm font-medium text-sky-600 dark:text-sky-300">
        {item.status}
      </p>
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
        {item.description}
      </p>
    </motion.article>
  )
}

export default AirQualityCard
