import { motion } from 'framer-motion'
import { Radar } from 'lucide-react'
import { useMemo, useState } from 'react'
import MapPreviewCard from '../components/MapPreviewCard'
import PageWrapper from '../components/PageWrapper'
import SectionHeader from '../components/SectionHeader'
import { mapData } from '../data/weatherData'
import { getLayerStyle } from '../utils/mapLayers'
import { fadeUp } from '../utils/motion'

function distanceKm(a, b) {
  const toRad = (deg) => (deg * Math.PI) / 180
  const earth = 6371
  const dLat = toRad(b.lat - a.lat)
  const dLon = toRad(b.lon - a.lon)
  const lat1 = toRad(a.lat)
  const lat2 = toRad(b.lat)

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2

  return 2 * earth * Math.asin(Math.sqrt(h))
}

function directionText(from, to) {
  const dLat = to.lat - from.lat
  const dLon = to.lon - from.lon

  const vertical = dLat >= 0 ? 'North' : 'South'
  const horizontal = dLon >= 0 ? 'East' : 'West'

  if (Math.abs(dLat) < 0.15) {
    return horizontal
  }
  if (Math.abs(dLon) < 0.15) {
    return vertical
  }
  return `${vertical}-${horizontal}`
}

function radarActivity(layer, city) {
  const condition = city.condition.toLowerCase()
  if (layer === 'Precipitation') {
    if (condition.includes('thunder') || condition.includes('rain')) {
      return 'High'
    }
    return 'Moderate'
  }
  if (layer === 'Temperature') {
    if (city.temp >= 32) {
      return 'High Heat'
    }
    return 'Moderate'
  }
  if (city.windSpeed >= 20) {
    return 'Windy'
  }
  return 'Moderate'
}

function MapsPage() {
  const [activeLayer, setActiveLayer] = useState(mapData.layers[0])
  const [activeCityName, setActiveCityName] = useState(mapData.cities[0].name)

  const activeCity = useMemo(
    () =>
      mapData.cities.find((city) => city.name === activeCityName) || mapData.cities[0],
    [activeCityName],
  )

  const nearest = useMemo(() => {
    const others = mapData.cities.filter((city) => city.name !== activeCity.name)
    if (!others.length) {
      return null
    }
    return others
      .map((city) => ({
        city,
        distance: distanceKm(activeCity, city),
      }))
      .sort((a, b) => a.distance - b.distance)[0]
  }, [activeCity])

  const sideStats = useMemo(() => {
    const layerStyle = getLayerStyle(activeLayer)
    const nearestCellText = nearest
      ? `${Math.round(nearest.distance)} km ${directionText(activeCity, nearest.city)}`
      : 'N/A'

    return [
      {
        label: 'Radar Activity',
        value: radarActivity(activeLayer, activeCity),
      },
      {
        label: 'Nearest Cell',
        value: nearestCellText,
      },
      {
        label: 'Wind Direction',
        value: `${activeCity.windDir} ${activeCity.windSpeed} km/h`,
      },
      {
        label: 'Sea-Level Pressure',
        value: `${activeCity.pressure} hPa`,
      },
      {
        label: 'Overlay Radius',
        value: `${Math.round(layerStyle.radius / 1000)} km`,
      },
    ]
  }, [activeCity, activeLayer, nearest])

  return (
    <PageWrapper mood="rainy">
      <div className="space-y-8">
        <motion.section variants={fadeUp} initial="hidden" animate="visible">
          <SectionHeader
            title="Weather Maps"
            subtitle="Interactive OpenStreetMap integration with city selection and weather-style map layers."
          />
        </motion.section>

        <div className="grid gap-5 lg:grid-cols-[1.5fr_0.7fr]">
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <MapPreviewCard
              mapData={mapData}
              activeLayer={activeLayer}
              activeCityName={activeCityName}
              onActiveLayerChange={setActiveLayer}
              onActiveCityChange={setActiveCityName}
            />
          </motion.section>

          <motion.aside
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4"
          >
            <div className="glass-card p-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-medium text-sky-700 dark:text-sky-300">
                <Radar className="h-3.5 w-3.5" />
                Side Panel Stats
              </div>
              <div className="mt-4 space-y-3">
                {sideStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/50 bg-white/60 p-3 dark:border-white/10 dark:bg-white/5"
                  >
                    <p className="text-xs text-slate-500 dark:text-slate-300">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-100">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-5">
              <p className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                OpenStreetMap Layers
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Active city: {activeCity.name}. Active layer: {activeLayer}. Side
                panel values now update dynamically as you change map controls.
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </PageWrapper>
  )
}

export default MapsPage
