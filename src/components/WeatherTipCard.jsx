import { motion } from 'framer-motion'
import { Lightbulb } from 'lucide-react'

function WeatherTipCard({ tip }) {
  return (
    <motion.article whileHover={{ y: -4 }} className="glass-card p-5">
      <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-700 dark:bg-amber-500/20 dark:text-amber-200">
        <Lightbulb className="h-3.5 w-3.5" />
        Daily Insight
      </div>
      <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
        {tip.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {tip.text}
      </p>
    </motion.article>
  )
}

export default WeatherTipCard
