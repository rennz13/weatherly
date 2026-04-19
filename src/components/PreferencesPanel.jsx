import { Clock3, Thermometer } from 'lucide-react'
import { useWeatherPreferences } from '../context/WeatherPreferencesContext'
import SegmentedControl from './ui/SegmentedControl'

function PreferencesPanel() {
  const { temperatureUnit, timeFormat, setTemperatureUnit, setTimeFormat } =
    useWeatherPreferences()

  return (
    <section className="glass-card p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
          Display Preferences
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-300">
          Stored locally in your browser
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/60 bg-white/60 p-3 dark:border-white/10 dark:bg-white/5">
          <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-300">
            <Thermometer className="h-3.5 w-3.5" />
            Temperature Unit
          </p>
          <SegmentedControl
            ariaLabel="Temperature Unit"
            value={temperatureUnit}
            onChange={setTemperatureUnit}
            options={[
              { value: 'celsius', label: 'Celsius' },
              { value: 'fahrenheit', label: 'Fahrenheit' },
            ]}
          />
        </div>

        <div className="rounded-2xl border border-white/60 bg-white/60 p-3 dark:border-white/10 dark:bg-white/5">
          <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-300">
            <Clock3 className="h-3.5 w-3.5" />
            Time Format
          </p>
          <SegmentedControl
            ariaLabel="Time Format"
            value={timeFormat}
            onChange={setTimeFormat}
            options={[
              { value: '12h', label: '12-hour' },
              { value: '24h', label: '24-hour' },
            ]}
          />
        </div>
      </div>
    </section>
  )
}

export default PreferencesPanel
