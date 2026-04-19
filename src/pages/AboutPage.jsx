import { motion } from 'framer-motion'
import PageWrapper from '../components/PageWrapper'
import SectionHeader from '../components/SectionHeader'
import { aboutContent } from '../data/weatherData'
import { fadeUp } from '../utils/motion'

function AboutPage() {
  return (
    <PageWrapper mood="sunny">
      <div className="space-y-8">
        <motion.section variants={fadeUp} initial="hidden" animate="visible">
          <SectionHeader
            title="About Weatherly"
            subtitle="A modern weather dashboard concept built with clean architecture and premium UI polish."
          />
          <div className="glass-card p-6">
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {aboutContent.intro}
            </p>
          </div>
        </motion.section>

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-4 lg:grid-cols-2"
        >
          <article className="glass-card p-5">
            <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
              Mission
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {aboutContent.mission}
            </p>
          </article>

          <article className="glass-card p-5">
            <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
              What Weatherly Offers
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {aboutContent.features.map((feature) => (
                <li key={feature} className="rounded-xl bg-white/65 p-3 dark:bg-white/5">
                  {feature}
                </li>
              ))}
            </ul>
          </article>
        </motion.section>

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="glass-card p-6"
        >
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            Future Roadmap
          </h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {aboutContent.roadmap.map((item, index) => (
              <article
                key={item}
                className="rounded-2xl border border-white/60 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5"
              >
                <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-300">
                  Phase {index + 1}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-100">
                  {item}
                </p>
              </article>
            ))}
          </div>
        </motion.section>
      </div>
    </PageWrapper>
  )
}

export default AboutPage
