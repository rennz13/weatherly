import { motion } from 'framer-motion'
import WeatherIcon from './WeatherIcon'

function HighlightCard({ item }) {
  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.01 }}
      className="glass-card p-4"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-600 dark:text-slate-300">{item.label}</p>
        <div className="rounded-full bg-white/70 p-2 text-slate-700 dark:bg-white/10 dark:text-slate-100">
          <WeatherIcon icon={item.icon} className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-3 font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
        {item.value}
      </p>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{item.detail}</p>
    </motion.article>
  )
}

export default HighlightCard
