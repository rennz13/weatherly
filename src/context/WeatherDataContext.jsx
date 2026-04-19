/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import {
  airQualityInsights,
  citySuggestions,
  currentWeather,
  dailyForecast,
  forecastMetrics,
  hourlyForecast,
  recentSearches as defaultRecentSearches,
  weatherHighlights,
  weatherTip,
} from '../data/weatherData'
import { fetchCitySuggestions, fetchForecastByQuery } from '../services/weatherApi'
import { mapSearchResponse, mapWeatherApiResponse } from '../utils/weatherMappers'

const RECENT_SEARCHES_KEY = 'weatherly-recent-searches'
const LOCATION_PREF_KEY = 'weatherly-location-enabled'

const initialWeatherBundle = {
  currentWeather,
  weatherHighlights,
  hourlyForecast,
  dailyForecast,
  airQualityInsights,
  weatherTip,
  forecastMetrics,
  lastUpdatedTime: '',
}

const WeatherDataContext = createContext(null)

function readRecentSearches() {
  const stored = localStorage.getItem(RECENT_SEARCHES_KEY)
  if (!stored) {
    return defaultRecentSearches
  }

  try {
    const parsed = JSON.parse(stored)
    if (Array.isArray(parsed) && parsed.length) {
      return parsed
    }
    return defaultRecentSearches
  } catch {
    return defaultRecentSearches
  }
}

function getInitialLocationPermission() {
  if (typeof navigator === 'undefined') {
    return 'unknown'
  }
  if (!('geolocation' in navigator)) {
    return 'unsupported'
  }
  if (!navigator.permissions?.query) {
    return 'prompt'
  }
  return 'unknown'
}

export function WeatherDataProvider({ children }) {
  const [weatherBundle, setWeatherBundle] = useState(initialWeatherBundle)
  const [recentSearches, setRecentSearches] = useState(readRecentSearches)
  const [suggestions, setSuggestions] = useState(citySuggestions.slice(0, 5))
  const [isWeatherLoading, setIsWeatherLoading] = useState(false)
  const [isSuggestionLoading, setIsSuggestionLoading] = useState(false)
  const [weatherError, setWeatherError] = useState('')
  const [locationError, setLocationError] = useState('')
  const [locationPermission, setLocationPermission] = useState(
    getInitialLocationPermission,
  )
  const [isLocating, setIsLocating] = useState(false)
  const [activeQuery, setActiveQuery] = useState(currentWeather.city)

  const weatherAbortRef = useRef(null)
  const suggestionAbortRef = useRef(null)

  const pushRecentSearch = useCallback((cityLabel) => {
    if (!cityLabel) {
      return
    }

    setRecentSearches((current) => {
      const next = [cityLabel, ...current.filter((item) => item !== cityLabel)].slice(
        0,
        6,
      )
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const loadWeather = useCallback(
    async (query, options = {}) => {
      const { persistRecent = true } = options
      const trimmedQuery = query?.trim()
      if (!trimmedQuery) {
        return null
      }

      if (weatherAbortRef.current) {
        weatherAbortRef.current.abort()
      }
      const controller = new AbortController()
      weatherAbortRef.current = controller

      setIsWeatherLoading(true)
      setWeatherError('')

      try {
        const payload = await fetchForecastByQuery(trimmedQuery, {
          days: 10,
          signal: controller.signal,
        })
        const mapped = mapWeatherApiResponse(payload)
        setWeatherBundle(mapped)
        setActiveQuery(trimmedQuery)

        if (persistRecent) {
          pushRecentSearch(mapped.currentWeather.city)
        }

        return mapped
      } catch (error) {
        if (error?.name === 'AbortError') {
          return null
        }
        setWeatherError(error?.message || 'Failed to load weather data.')
        return null
      } finally {
        setIsWeatherLoading(false)
      }
    },
    [pushRecentSearch],
  )

  const searchCities = useCallback(async (query) => {
    const trimmedQuery = query?.trim()
    if (!trimmedQuery) {
      setSuggestions([])
      setIsSuggestionLoading(false)
      return
    }

    if (suggestionAbortRef.current) {
      suggestionAbortRef.current.abort()
    }
    const controller = new AbortController()
    suggestionAbortRef.current = controller
    setIsSuggestionLoading(true)

    try {
      const payload = await fetchCitySuggestions(trimmedQuery, {
        signal: controller.signal,
      })
      setSuggestions(mapSearchResponse(payload))
    } catch (error) {
      if (error?.name !== 'AbortError') {
        setSuggestions([])
      }
    } finally {
      setIsSuggestionLoading(false)
    }
  }, [])

  const loadCurrentLocationWeather = useCallback(async () => {
    if (!('geolocation' in navigator)) {
      setLocationPermission('unsupported')
      setLocationError('Geolocation is not available in this browser.')
      return null
    }

    setIsLocating(true)
    setLocationError('')

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          setLocationPermission('granted')
          localStorage.setItem(LOCATION_PREF_KEY, 'true')
          const mapped = await loadWeather(`${latitude},${longitude}`)
          setIsLocating(false)
          resolve(mapped)
        },
        (error) => {
          if (error?.code === 1) {
            setLocationPermission('denied')
          }
          setLocationError(error.message || 'Location access denied.')
          setIsLocating(false)
          resolve(null)
        },
        {
          enableHighAccuracy: true,
          timeout: 12000,
          maximumAge: 0,
        },
      )
    })
  }, [loadWeather])

  useEffect(() => {
    if (
      typeof navigator === 'undefined' ||
      !('geolocation' in navigator) ||
      !navigator.permissions?.query
    ) {
      return
    }

    let mounted = true
    let permissionStatus

    navigator.permissions
      .query({ name: 'geolocation' })
      .then((status) => {
        permissionStatus = status
        if (!mounted) {
          return
        }

        setLocationPermission(status.state)
        status.onchange = () => {
          setLocationPermission(status.state)
        }

        const autoEnabled = localStorage.getItem(LOCATION_PREF_KEY) === 'true'
        if (autoEnabled && status.state === 'granted') {
          setTimeout(() => {
            loadCurrentLocationWeather()
          }, 0)
        }
      })
      .catch(() => {
        if (mounted) {
          setLocationPermission('prompt')
        }
      })

    return () => {
      mounted = false
      if (permissionStatus) {
        permissionStatus.onchange = null
      }
    }
  }, [loadCurrentLocationWeather])

  useEffect(
    () => () => {
      weatherAbortRef.current?.abort()
      suggestionAbortRef.current?.abort()
    },
    [],
  )

  const value = useMemo(
    () => ({
      weatherBundle,
      activeQuery,
      recentSearches,
      suggestions,
      isWeatherLoading,
      isSuggestionLoading,
      weatherError,
      locationError,
      locationPermission,
      isLocating,
      loadWeather,
      searchCities,
      loadCurrentLocationWeather,
    }),
    [
      activeQuery,
      isSuggestionLoading,
      isWeatherLoading,
      isLocating,
      loadWeather,
      locationError,
      locationPermission,
      recentSearches,
      searchCities,
      suggestions,
      loadCurrentLocationWeather,
      weatherBundle,
      weatherError,
    ],
  )

  return (
    <WeatherDataContext.Provider value={value}>{children}</WeatherDataContext.Provider>
  )
}

export function useWeatherData() {
  const context = useContext(WeatherDataContext)
  if (!context) {
    throw new Error('useWeatherData must be used inside WeatherDataProvider')
  }
  return context
}
