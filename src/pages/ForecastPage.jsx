import { motion } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'
import { useMemo, useState } from 'react'
import LoadingSkeleton from '../components/LoadingSkeleton'
import PageWrapper from '../components/PageWrapper'
import SectionHeader from '../components/SectionHeader'
import WeatherIcon from '../components/WeatherIcon'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import { useWeatherData } from '../context/WeatherDataContext'
import { useWeatherPreferences } from '../context/WeatherPreferencesContext'
import { forecastTabs } from '../data/weatherData'
import { fadeUp } from '../utils/motion'

function ForecastPage() {
  const [activeTab, setActiveTab] = useState(forecastTabs[0])
  const { formatTemperature } = useWeatherPreferences()
  const { weatherBundle, isWeatherLoading, weatherError, loadWeather } = useWeatherData()

  const { currentWeather, hourlyForecast, dailyForecast, forecastMetrics } = weatherBundle

  const trendData = useMemo(
    () => hourlyForecast.slice(0, 7).map((item) => item.temp),
    [hourlyForecast],
  )

  const metricsForTab = forecastMetrics[activeTab] || []

  return (
    <PageWrapper mood="cloudy">
      <div className="space-y-10">
        <motion.section variants={fadeUp} initial="hidden" animate="visible">
          <SectionHeader
            title="Forecast Overview"
            subtitle="Detailed weather outlook for your currently selected city."
          />
        </motion.section>

        {isWeatherLoading && (
          <div className="space-y-4">
            <LoadingSkeleton />
            <LoadingSkeleton />
          </div>
        )}

        {weatherError && !isWeatherLoading && (
          <EmptyState
            icon={AlertTriangle}
            title="Forecast Data Unavailable"
            description={weatherError}
            action={
              <Button variant="primary" onClick={() => loadWeather(currentWeather.city)}>
                Retry
              </Button>
            }
          />
        )}

        {!isWeatherLoading && !weatherError && (
          <>
            <motion.section
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="glass-card p-6 md:p-8"
            >
              <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-sm uppercase tracking-wide text-slate-500 dark:text-slate-300">
                    {currentWeather.city}
                  </p>
                  <p className="mt-1 font-display text-5xl font-semibold text-slate-900 dark:text-slate-100">
                    {formatTemperature(currentWeather.temperature)}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-200">
                    {currentWeather.summary}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/65 p-4 dark:bg-white/5">
                  <WeatherIcon
                    icon={currentWeather.icon}
                    className="h-14 w-14 text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>
            </motion.section>

            <motion.section
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="glass-card p-6"
            >
              <SectionHeader
                title="Hourly Forecast Chart"
                subtitle="Visual trend for the next hours based on live forecast data."
              />
              <div className="mt-4 rounded-3xl border border-white/60 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
                <div className="flex h-52 items-end gap-2">
                  {hourlyForecast.slice(0, 10).map((hour) => (
                    <div key={hour.time} className="flex flex-1 flex-col items-center gap-2">
                      <div
                        className="w-full rounded-t-lg bg-gradient-to-t from-sky-500/65 to-cyan-300/60 dark:from-sky-400/55 dark:to-cyan-300/35"
                        style={{ height: `${hour.temp * 4}px` }}
                      />
                      <span className="text-[11px] text-slate-500 dark:text-slate-300">
                        {hour.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>

            <motion.section
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="space-y-4"
            >
              <SectionHeader
                title="Metrics Tabs"
                subtitle="Live-derived weather metrics from your selected location."
              />
              <div className="flex flex-wrap gap-2">
                {forecastTabs.map((tab) => (
                  <Button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    variant={activeTab === tab ? 'primary' : 'secondary'}
                    size="sm"
                  >
                    {tab}
                  </Button>
                ))}
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {metricsForTab.map((metric) => (
                  <div key={metric.label} className="glass-card p-4">
                    <p className="text-sm text-slate-500 dark:text-slate-300">
                      {metric.label}
                    </p>
                    <p className="mt-2 font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <SectionHeader
                title="Daily Forecast Details"
                subtitle="Expanded daily cards with condition, min/max, and rain chance."
              />
              <div className="grid gap-3 md:grid-cols-2">
                {dailyForecast.map((day) => (
                  <article key={`${day.day}-${day.text}`} className="glass-card p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-800 dark:text-slate-100">
                        {day.day}
                      </p>
                      <WeatherIcon
                        icon={day.icon}
                        className="h-5 w-5 text-slate-700 dark:text-slate-100"
                      />
                    </div>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                      {day.text}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-sm">
                      <p className="text-slate-700 dark:text-slate-100">
                        {formatTemperature(day.min)} / {formatTemperature(day.max)}
                      </p>
                      <p className="text-slate-500 dark:text-slate-300">
                        Rain {day.rainChance}%
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </motion.section>

            <motion.section
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="glass-card p-6"
            >
              <SectionHeader
                title="Temperature Trend"
                subtitle="Quick view of changing temperatures for the next several hours."
              />
              <div className="mt-4 flex items-end gap-2">
                {trendData.map((value, index) => (
                  <div
                    key={`${value}-${index}`}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <div
                      className="w-full rounded-full bg-gradient-to-t from-sky-600/70 to-cyan-300/60 dark:from-sky-400/50 dark:to-cyan-200/30"
                      style={{ height: `${value * 3.5}px` }}
                    />
                    <span className="text-xs text-slate-500 dark:text-slate-300">
                      {formatTemperature(value)}
                    </span>
                  </div>
                ))}
              </div>
            </motion.section>
          </>
        )}
      </div>
    </PageWrapper>
  )
}

export default ForecastPage
