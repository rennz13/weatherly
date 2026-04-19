import { motion } from 'framer-motion'
import { pageTransition } from '../utils/motion'
import { moodThemes } from '../utils/weatherThemes'

function PageWrapper({ mood = 'sunny', children }) {
  return (
    <motion.main
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`relative overflow-hidden bg-gradient-to-br ${moodThemes[mood] || moodThemes.sunny}`}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="floating-blob absolute -left-24 top-10 h-56 w-56 rounded-full bg-cyan-300/25 blur-3xl dark:bg-cyan-400/20" />
        <div className="floating-blob absolute right-8 top-20 h-48 w-48 rounded-full bg-amber-300/25 blur-3xl dark:bg-amber-400/15" />
        <div className="floating-blob absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-sky-300/20 blur-3xl dark:bg-sky-500/10" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 md:px-6 lg:px-8">
        {children}
      </div>
    </motion.main>
  )
}

export default PageWrapper
