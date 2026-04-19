import { motion } from 'framer-motion'
import { fadeUp } from '../utils/motion'

function SectionHeader({ title, subtitle, action }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className="mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between"
    >
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 md:text-3xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300 md:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div>{action}</div>}
    </motion.div>
  )
}

export default SectionHeader
