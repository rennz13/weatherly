const WEATHER_API_BASE_URL = 'https://api.weatherapi.com/v1'

function getApiKey() {
  return import.meta.env.VITE_WEATHER_API_KEY
}

async function requestWeatherApi(path, params = {}, signal) {
  const apiKey = getApiKey()
  if (!apiKey) {
    throw new Error('Missing VITE_WEATHER_API_KEY in .env')
  }

  const url = new URL(`${WEATHER_API_BASE_URL}/${path}`)
  const query = new URLSearchParams({
    key: apiKey,
    ...params,
  })
  url.search = query.toString()

  const response = await fetch(url.toString(), { signal })
  const payload = await response.json()

  if (!response.ok) {
    const message =
      payload?.error?.message || 'Unable to fetch weather data from WeatherAPI'
    throw new Error(message)
  }

  return payload
}

export async function fetchForecastByQuery(query, options = {}) {
  const { days = 10, signal } = options
  return requestWeatherApi(
    'forecast.json',
    {
      q: query,
      days: String(days),
      aqi: 'yes',
      alerts: 'no',
    },
    signal,
  )
}

export async function fetchCitySuggestions(query, options = {}) {
  const { signal } = options
  if (!query?.trim()) {
    return []
  }

  return requestWeatherApi(
    'search.json',
    {
      q: query.trim(),
    },
    signal,
  )
}
