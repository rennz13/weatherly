import { motion } from 'framer-motion'
import { AlertTriangle, LocateFixed } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AirQualityCard from '../components/AirQualityCard'
import CurrentWeatherCard from '../components/CurrentWeatherCard'
import HeroSection from '../components/HeroSection'
import HighlightCard from '../components/HighlightCard'
import HourlyForecastSlider from '../components/HourlyForecastSlider'
import LoadingSkeleton from '../components/LoadingSkeleton'
import PageWrapper from '../components/PageWrapper'
import PreferencesPanel from '../components/PreferencesPanel'
import SavedCityCard from '../components/SavedCityCard'
import SearchBar from '../components/SearchBar'
import SectionHeader from '../components/SectionHeader'
import WeatherTipCard from '../components/WeatherTipCard'
import WeeklyForecastList from '../components/WeeklyForecastList'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import { useWeatherData } from '../context/WeatherDataContext'
import { savedCities } from '../data/weatherData'
import { fadeUp, staggerParent } from '../utils/motion'

function HomePage() {
  const navigate = useNavigate()
  const searchInputRef = useRef(null)
  const [query, setQuery] = useState('')

  const {
    weatherBundle,
    recentSearches,
    suggestions,
    isWeatherLoading,
    isSuggestionLoading,
    isLocating,
    weatherError,
    locationError,
    locationPermission,
    searchCities,
    loadWeather,
    loadCurrentLocationWeather,
  } = useWeatherData()

  const {
    currentWeather,
    weatherHighlights,
    hourlyForecast,
    dailyForecast,
    airQualityInsights,
    weatherTip,
    lastUpdatedTime,
  } = weatherBundle

  useEffect(() => {
    const onShortcut = (event) => {
      if (event.key === '/' && document.activeElement !== searchInputRef.current) {
        event.preventDefault()
        searchInputRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onShortcut)
    return () => window.removeEventListener('keydown', onShortcut)
  }, [])

  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed) {
      return
    }

    const timer = setTimeout(() => {
      searchCities(trimmed)
    }, 280)

    return () => clearTimeout(timer)
  }, [query, searchCities])

  const lastUpdatedLabel = useMemo(() => {
    if (!lastUpdatedTime) {
      return 'Just now'
    }
    return lastUpdatedTime
  }, [lastUpdatedTime])

  const locationStatusText = useMemo(() => {
    if (locationPermission === 'granted') {
      return 'Location access enabled. Weather can auto-detect your place.'
    }
    if (locationPermission === 'denied') {
      return 'Location was blocked. Enable location in browser settings and try again.'
    }
    if (locationPermission === 'unsupported') {
      return 'This browser does not support geolocation.'
    }
    return 'Allow location to auto-detect your place and show local weather instantly.'
  }, [locationPermission])

  const handleDetectLocation = async () => {
    const mapped = await loadCurrentLocationWeather()
    if (mapped?.currentWeather?.city) {
      setQuery(mapped.currentWeather.city)
    }
  }

  return (
    <PageWrapper mood={currentWeather.mood}>
      <div className="space-y-10 md:space-y-12">
        <HeroSection />

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="glass-card p-4 md:p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Location Auto Detect
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {locationStatusText}
                </p>
                {locationError && (
                  <p className="mt-2 text-xs text-red-600 dark:text-red-300">
                    {locationError}
                  </p>
                )}
              </div>
              <Button
                variant={locationPermission === 'granted' ? 'secondary' : 'primary'}
                onClick={handleDetectLocation}
                disabled={isLocating || locationPermission === 'unsupported'}
              >
                <LocateFixed className="h-4 w-4" />
                {isLocating
                  ? 'Detecting Location...'
                  : locationPermission === 'granted'
                    ? 'Refresh My Location'
                    : 'Allow Location'}
              </Button>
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
            title="Search & Location"
            subtitle="Live city suggestions powered by WeatherAPI."
          />
          <SearchBar
            inputRef={searchInputRef}
            query={query}
            onQueryChange={setQuery}
            onSelectCity={async (city) => {
              setQuery(city)
              await loadWeather(city)
            }}
            onSubmitQuery={async (city) => {
              await loadWeather(city)
            }}
            onUseCurrentLocation={handleDetectLocation}
            recentSearches={recentSearches}
            suggestions={suggestions}
            isSearching={isSuggestionLoading}
            isLocating={isLocating}
          />
          <div className="text-xs text-slate-500 dark:text-slate-300">
            Tip: Press <kbd className="rounded border border-slate-300 px-1 dark:border-slate-600">/</kbd>{' '}
            to jump to city search.
          </div>
        </motion.section>

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <PreferencesPanel />
        </motion.section>

        <div className="section-divider" />

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-5"
        >
          <SectionHeader
            title="Current Weather"
            subtitle="This section updates dynamically based on your city search."
            action={
              <span
                className="rounded-full border border-white/60 bg-white/65 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                aria-live="polite"
              >
                Updated {lastUpdatedLabel}
              </span>
            }
          />

          {weatherError ? (
            <EmptyState
              icon={AlertTriangle}
              title="Unable to fetch weather right now"
              description={weatherError}
              action={
                <Button variant="primary" onClick={() => loadWeather(currentWeather.city)}>
                  Retry
                </Button>
              }
            />
          ) : isWeatherLoading ? (
            <LoadingSkeleton />
          ) : (
            <CurrentWeatherCard weather={currentWeather} />
          )}

          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {weatherHighlights.map((item) => (
              <motion.div key={item.label} variants={fadeUp}>
                <HighlightCard item={item} />
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <SectionHeader
            title="Hourly Forecast"
            subtitle="Swipe-friendly hourly weather cards with smooth horizontal scrolling."
          />
          <HourlyForecastSlider hourlyForecast={hourlyForecast} />
        </motion.section>

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <SectionHeader
            title="10-Day Forecast"
            subtitle="Clear, scan-friendly daily weather outlook with rain chance."
          />
          <WeeklyForecastList dailyForecast={dailyForecast} />
        </motion.section>

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <SectionHeader
            title="Air Quality & Insights"
            subtitle="Informative premium cards for health context and daily advice."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {airQualityInsights.map((item) => (
              <AirQualityCard key={item.title} item={item} />
            ))}
            <WeatherTipCard tip={weatherTip} />
          </div>
        </motion.section>

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <SectionHeader
            title="Saved Cities"
            subtitle="Quick access preview cards for your favorite locations."
            action={
              <Button size="sm" onClick={() => navigate('/saved-cities')}>
                View All
              </Button>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {savedCities.map((city) => (
              <SavedCityCard
                key={city.city}
                city={city}
                onClick={() => navigate('/saved-cities')}
              />
            ))}
          </div>
        </motion.section>
      </div>
    </PageWrapper>
  )
}

export default HomePage
