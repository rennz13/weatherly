import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { fadeUp, staggerParent } from '../utils/motion'

function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/50 bg-gradient-to-br from-white/70 via-sky-100/70 to-cyan-100/50 p-7 shadow-glass backdrop-blur-xl dark:border-white/10 dark:from-white/10 dark:via-sky-500/10 dark:to-cyan-500/10 md:p-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="floating-blob absolute -left-12 top-8 h-44 w-44 rounded-full bg-sky-300/25 blur-3xl dark:bg-sky-400/20" />
        <div className="floating-blob absolute right-0 top-0 h-40 w-40 rounded-full bg-amber-300/25 blur-3xl dark:bg-amber-400/20" />
      </div>

      <motion.div
        variants={staggerParent}
        initial="hidden"
        animate="visible"
        className="relative max-w-3xl"
      >
        <motion.h1
          variants={fadeUp}
          className="font-display text-4xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-slate-100 md:text-6xl"
        >
          Your Daily Weather, Beautifully Presented
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mt-4 text-base text-slate-700 dark:text-slate-200 md:text-lg"
        >
          Stay ready for every hour with elegant forecasts, clearer weather
          insights, and a dashboard designed for calm decisions.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-7">
          <Link
            to="/forecast"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:scale-[1.02] hover:bg-slate-800 active:scale-[0.98] dark:bg-sky-500 dark:text-slate-900 dark:hover:bg-sky-400"
          >
            Check Forecast
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection
