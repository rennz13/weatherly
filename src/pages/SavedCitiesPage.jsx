import { motion } from 'framer-motion'
import { BookmarkX, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import PageWrapper from '../components/PageWrapper'
import SavedCityCard from '../components/SavedCityCard'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import { savedCities as initialCities } from '../data/weatherData'
import { fadeUp } from '../utils/motion'

function SavedCitiesPage() {
  const [cities, setCities] = useState(initialCities)

  const removeCity = (name) =>
    setCities((current) => current.filter((city) => city.city !== name))

  return (
    <PageWrapper mood="night">
      <div className="space-y-8">
        <motion.section variants={fadeUp} initial="hidden" animate="visible">
          <SectionHeader
            title="Saved Cities"
            subtitle="Manage your favorite locations with a premium card layout and quick controls."
            action={
              <Button onClick={() => setCities(initialCities)} size="sm">
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Mock Cities
              </Button>
            }
          />
        </motion.section>

        {cities.length === 0 ? (
          <motion.section variants={fadeUp} initial="hidden" animate="visible">
            <EmptyState
              icon={BookmarkX}
              title="No saved cities yet"
              description="This is the empty state design. Once users save locations, they appear here with quick weather snapshots."
            />
          </motion.section>
        ) : (
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {cities.map((city) => (
              <SavedCityCard
                key={city.city}
                city={city}
                showRemove
                onRemove={removeCity}
              />
            ))}
          </motion.section>
        )}
      </div>
    </PageWrapper>
  )
}

export default SavedCitiesPage
