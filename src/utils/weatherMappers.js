function toDateFromWeatherApi(value) {
  if (!value) {
    return new Date()
  }
  return new Date(value.replace(' ', 'T'))
}

function toFixedNumber(value, digits = 0) {
  const parsed = Number(value ?? 0)
  if (!Number.isFinite(parsed)) {
    return '0'
  }
  return parsed.toFixed(digits)
}

function mapConditionToIcon(conditionText, isDay = 1) {
  const text = (conditionText || '').toLowerCase()

  if (text.includes('thunder') || text.includes('storm')) {
    return 'storm'
  }

  if (
    text.includes('rain') ||
    text.includes('drizzle') ||
    text.includes('shower')
  ) {
    return 'rainy'
  }

  if (text.includes('partly') && text.includes('cloud')) {
    return isDay ? 'partlyCloudy' : 'nightCloudy'
  }

  if (text.includes('cloud') || text.includes('overcast') || text.includes('mist')) {
    return isDay ? 'cloudy' : 'nightCloudy'
  }

  if (text.includes('clear')) {
    return isDay ? 'sunny' : 'nightClear'
  }

  if (text.includes('sun')) {
    return 'sunny'
  }

  return isDay ? 'partlyCloudy' : 'nightClear'
}

function mapMoodFromIcon(icon) {
  if (icon === 'storm' || icon === 'rainy') {
    return 'rainy'
  }
  if (icon === 'nightClear' || icon === 'nightCloudy') {
    return 'night'
  }
  if (icon === 'cloudy') {
    return 'cloudy'
  }
  return 'sunny'
}

function formatLocalTimeLabel(localTime) {
  const date = toDateFromWeatherApi(localTime)
  const day = date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  })
  const time = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })

  return `${day} | ${time}`
}

function formatHourLabel(dateLike, index) {
  if (index === 0) {
    return 'Now'
  }
  const date = new Date(dateLike * 1000)
  return date.toLocaleTimeString('en-US', { hour: 'numeric' })
}

function statusFromUsEpaIndex(index) {
  const value = Number(index || 0)
  if (value <= 1) {
    return 'Good'
  }
  if (value <= 2) {
    return 'Moderate'
  }
  if (value <= 3) {
    return 'Unhealthy (Sensitive)'
  }
  if (value <= 4) {
    return 'Unhealthy'
  }
  if (value <= 5) {
    return 'Very Unhealthy'
  }
  return 'Hazardous'
}

function dayLabel(dateString, index) {
  if (index === 0) {
    return 'Today'
  }
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { weekday: 'short' })
}

function buildTip(current, firstDay) {
  const rainChance = Number(firstDay?.day?.daily_chance_of_rain || 0)
  const uv = Number(current?.uv || 0)
  const windKph = Number(current?.wind_kph || 0)

  if (rainChance >= 60) {
    return 'Carry an umbrella today. Showers are likely in your area.'
  }
  if (uv >= 7) {
    return 'UV is high. Bring sunscreen and stay hydrated when outdoors.'
  }
  if (windKph >= 25) {
    return 'Expect breezy conditions. A light jacket can help outdoors.'
  }
  return 'Pleasant weather overall. Great time for a short outdoor walk.'
}

function computeForecastMetrics(current, firstDay, hourlyForecast) {
  const todayHours = hourlyForecast.slice(0, 24)

  const morning = todayHours
    .filter((hour) => hour.time.includes('AM'))
    .map((hour) => hour.temp)
  const afternoon = todayHours
    .filter((hour) => hour.time.includes('PM'))
    .map((hour) => hour.temp)
  const night = todayHours.filter((hour) => hour.time.includes('PM')).slice(-4)
  const afternoonPeak = afternoon.length
    ? Math.max(...afternoon)
    : Math.round(firstDay.day.maxtemp_c)

  const average = (values, fallback = 0) => {
    if (!values.length) {
      return fallback
    }
    return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
  }

  return {
    Temperature: [
      { label: 'Morning Avg', value: `${average(morning, firstDay.day.avgtemp_c)} C` },
      {
        label: 'Afternoon Peak',
        value: `${Math.round(afternoonPeak)} C`,
      },
      {
        label: 'Night Average',
        value: `${average(night.map((item) => item.temp), firstDay.day.mintemp_c)} C`,
      },
    ],
    Rainfall: [
      { label: 'Daily Chance', value: `${firstDay.day.daily_chance_of_rain}%` },
      {
        label: 'Expected Burst',
        value: `${toFixedNumber(firstDay.day.totalprecip_mm, 1)} mm`,
      },
      {
        label: 'Storm Risk',
        value: Number(firstDay.day.daily_chance_of_rain) >= 65 ? 'Elevated' : 'Low',
      },
    ],
    Wind: [
      { label: 'Average Speed', value: `${Math.round(current.wind_kph)} km/h` },
      { label: 'Direction', value: current.wind_dir || 'N/A' },
      { label: 'Gusts', value: `${Math.round(current.gust_kph)} km/h` },
    ],
  }
}

export function mapWeatherApiResponse(payload) {
  const location = payload?.location || {}
  const current = payload?.current || {}
  const forecastDays = payload?.forecast?.forecastday || []
  const firstDay = forecastDays[0] || {}

  const currentIcon = mapConditionToIcon(current?.condition?.text, current?.is_day)
  const mood = mapMoodFromIcon(currentIcon)

  const currentWeather = {
    city: location.name || 'Unknown',
    country: location.country || '',
    localTime: formatLocalTimeLabel(location.localtime),
    temperature: Math.round(current.temp_c ?? 0),
    high: Math.round(firstDay?.day?.maxtemp_c ?? current.temp_c ?? 0),
    low: Math.round(firstDay?.day?.mintemp_c ?? current.temp_c ?? 0),
    feelsLike: Math.round(current.feelslike_c ?? current.temp_c ?? 0),
    condition: current?.condition?.text || 'Unknown',
    summary: `${current?.condition?.text || 'Current conditions'} with ${
      Math.round(current.wind_kph || 0)
    } km/h winds and ${current.humidity || 0}% humidity.`,
    icon: currentIcon,
    mood,
  }

  const weatherHighlights = [
    {
      label: 'Humidity',
      value: `${Math.round(current.humidity || 0)}%`,
      detail: Number(current.humidity || 0) >= 75 ? 'Muggy' : 'Comfortable',
      icon: 'humidity',
    },
    {
      label: 'Wind Speed',
      value: `${Math.round(current.wind_kph || 0)} km/h`,
      detail: current.wind_dir || 'N/A',
      icon: 'wind',
    },
    {
      label: 'UV Index',
      value: `${toFixedNumber(current.uv, 0)}`,
      detail: Number(current.uv || 0) >= 7 ? 'High' : 'Moderate',
      icon: 'uv',
    },
    {
      label: 'Pressure',
      value: `${Math.round(current.pressure_mb || 0)} hPa`,
      detail: 'Sea-level estimate',
      icon: 'pressure',
    },
    {
      label: 'Visibility',
      value: `${toFixedNumber(current.vis_km, 1)} km`,
      detail: Number(current.vis_km || 0) >= 8 ? 'Clear' : 'Hazy',
      icon: 'visibility',
    },
    {
      label: 'Sunrise / Sunset',
      value: `${firstDay?.astro?.sunrise || '--'} / ${firstDay?.astro?.sunset || '--'}`,
      detail: `${firstDay?.astro?.moon_phase || 'Daylight cycle'}`,
      icon: 'sunrise',
    },
  ]

  const nowEpoch = Number(current.last_updated_epoch || 0)
  const allHours = forecastDays.flatMap((day) => day.hour || [])
  const upcomingHours = allHours.filter((hour) => hour.time_epoch >= nowEpoch).slice(0, 12)
  const hourlySource = upcomingHours.length ? upcomingHours : allHours.slice(0, 12)

  const hourlyForecast = hourlySource.map((hour, index) => ({
    time: formatHourLabel(hour.time_epoch, index),
    temp: Math.round(hour.temp_c || 0),
    rain: Math.round(hour.chance_of_rain || 0),
    icon: mapConditionToIcon(hour?.condition?.text, hour?.is_day),
  }))

  const dailyForecast = forecastDays.map((day, index) => ({
    day: dayLabel(day.date, index),
    icon: mapConditionToIcon(day?.day?.condition?.text, 1),
    text: day?.day?.condition?.text || 'Unknown',
    min: Math.round(day?.day?.mintemp_c || 0),
    max: Math.round(day?.day?.maxtemp_c || 0),
    rainChance: Math.round(day?.day?.daily_chance_of_rain || 0),
  }))

  const usEpaIndex = Number(current?.air_quality?.['us-epa-index'] || 0)
  const pm25 = toFixedNumber(current?.air_quality?.pm2_5, 1)
  const airQualityInsights = [
    {
      title: 'Air Quality',
      value: usEpaIndex ? `AQI ${usEpaIndex}` : 'AQI N/A',
      status: statusFromUsEpaIndex(usEpaIndex),
      description: `PM2.5 concentration is ${pm25}. Use caution if you are sensitive to air pollution.`,
      icon: 'air',
    },
    {
      title: 'Health Note',
      value: Number(current.uv || 0) >= 7 ? 'UV High' : 'UV Moderate',
      status: Number(current.uv || 0) >= 7 ? 'Sun protection advised' : 'Outdoor-friendly',
      description:
        Number(current.uv || 0) >= 7
          ? 'Wear sunscreen and avoid direct noon exposure.'
          : 'Conditions are suitable for light outdoor activities.',
      icon: 'leaf',
    },
  ]

  const weatherTip = {
    title: 'Weather Tip',
    text: buildTip(current, firstDay),
  }

  const forecastMetrics =
    firstDay?.day && hourlyForecast.length
      ? computeForecastMetrics(current, firstDay, hourlyForecast)
      : {
          Temperature: [],
          Rainfall: [],
          Wind: [],
        }

  return {
    currentWeather,
    weatherHighlights,
    hourlyForecast,
    dailyForecast,
    airQualityInsights,
    weatherTip,
    forecastMetrics,
    lastUpdatedTime: current.last_updated || location.localtime || '',
  }
}

export function mapSearchResponse(payload = []) {
  return payload.map((city) => {
    const region = city.region ? `, ${city.region}` : ''
    return `${city.name}${region}, ${city.country}`
  })
}
