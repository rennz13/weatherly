/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from 'react'
import { formatLocalTimeLabel, formatTemperature } from '../utils/formatters'

const WeatherPreferencesContext = createContext(null)

function getInitialSetting(key, fallback) {
  const value = localStorage.getItem(key)
  return value || fallback
}

export function WeatherPreferencesProvider({ children }) {
  const [temperatureUnit, setTemperatureUnit] = useState(() =>
    getInitialSetting('weatherly-temp-unit', 'celsius'),
  )
  const [timeFormat, setTimeFormat] = useState(() =>
    getInitialSetting('weatherly-time-format', '12h'),
  )

  const value = useMemo(
    () => ({
      temperatureUnit,
      timeFormat,
      setTemperatureUnit: (unit) => {
        setTemperatureUnit(unit)
        localStorage.setItem('weatherly-temp-unit', unit)
      },
      setTimeFormat: (format) => {
        setTimeFormat(format)
        localStorage.setItem('weatherly-time-format', format)
      },
      formatTemperature: (input) => formatTemperature(input, temperatureUnit),
      formatLocalTime: (input) => formatLocalTimeLabel(input, timeFormat),
    }),
    [temperatureUnit, timeFormat],
  )

  return (
    <WeatherPreferencesContext.Provider value={value}>
      {children}
    </WeatherPreferencesContext.Provider>
  )
}

export function useWeatherPreferences() {
  const context = useContext(WeatherPreferencesContext)
  if (!context) {
    throw new Error(
      'useWeatherPreferences must be used inside WeatherPreferencesProvider',
    )
  }
  return context
}
