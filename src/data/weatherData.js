export const currentWeather = {
  city: 'Manila',
  country: 'Philippines',
  localTime: 'Sunday, Apr 19 | 4:45 PM',
  temperature: 31,
  high: 34,
  low: 26,
  feelsLike: 35,
  condition: 'Partly Cloudy',
  summary: 'Partly cloudy with warm humidity and a light evening breeze.',
  icon: 'partlyCloudy',
  mood: 'sunny',
}

export const recentSearches = ['Quezon City', 'Baguio', 'Panabo', 'Cebu']

export const citySuggestions = [
  'Manila',
  'Makati',
  'Quezon City',
  'Taguig',
  'Davao',
  'Cebu',
  'Panabo',
  'Iloilo',
]

export const weatherHighlights = [
  {
    label: 'Humidity',
    value: '78%',
    detail: 'Muggy',
    icon: 'humidity',
  },
  {
    label: 'Wind Speed',
    value: '14 km/h',
    detail: 'ESE',
    icon: 'wind',
  },
  {
    label: 'UV Index',
    value: '6',
    detail: 'Moderate',
    icon: 'uv',
  },
  {
    label: 'Pressure',
    value: '1010 hPa',
    detail: 'Steady',
    icon: 'pressure',
  },
  {
    label: 'Visibility',
    value: '9.6 km',
    detail: 'Clear',
    icon: 'visibility',
  },
  {
    label: 'Sunrise / Sunset',
    value: '5:41 AM / 6:18 PM',
    detail: '12h 37m daylight',
    icon: 'sunrise',
  },
]

export const hourlyForecast = [
  { time: 'Now', temp: 31, rain: 15, icon: 'partlyCloudy' },
  { time: '5 PM', temp: 31, rain: 20, icon: 'cloudy' },
  { time: '6 PM', temp: 30, rain: 24, icon: 'cloudy' },
  { time: '7 PM', temp: 29, rain: 35, icon: 'rainy' },
  { time: '8 PM', temp: 28, rain: 42, icon: 'rainy' },
  { time: '9 PM', temp: 28, rain: 38, icon: 'rainy' },
  { time: '10 PM', temp: 27, rain: 26, icon: 'cloudy' },
  { time: '11 PM', temp: 27, rain: 18, icon: 'nightClear' },
  { time: '12 AM', temp: 26, rain: 12, icon: 'nightClear' },
  { time: '1 AM', temp: 26, rain: 10, icon: 'nightClear' },
]

export const dailyForecast = [
  {
    day: 'Today',
    icon: 'partlyCloudy',
    text: 'Partly cloudy',
    min: 26,
    max: 34,
    rainChance: 35,
  },
  {
    day: 'Mon',
    icon: 'rainy',
    text: 'Scattered rain',
    min: 25,
    max: 32,
    rainChance: 65,
  },
  {
    day: 'Tue',
    icon: 'rainy',
    text: 'Light showers',
    min: 25,
    max: 31,
    rainChance: 58,
  },
  {
    day: 'Wed',
    icon: 'cloudy',
    text: 'Mostly cloudy',
    min: 26,
    max: 33,
    rainChance: 28,
  },
  {
    day: 'Thu',
    icon: 'storm',
    text: 'Thunderstorms',
    min: 25,
    max: 31,
    rainChance: 72,
  },
  {
    day: 'Fri',
    icon: 'partlyCloudy',
    text: 'Warm intervals',
    min: 26,
    max: 33,
    rainChance: 24,
  },
  {
    day: 'Sat',
    icon: 'sunny',
    text: 'Sunny spells',
    min: 27,
    max: 34,
    rainChance: 18,
  },
  {
    day: 'Sun',
    icon: 'rainy',
    text: 'Evening rain',
    min: 26,
    max: 32,
    rainChance: 60,
  },
  {
    day: 'Mon',
    icon: 'cloudy',
    text: 'Cloudy',
    min: 25,
    max: 31,
    rainChance: 40,
  },
  {
    day: 'Tue',
    icon: 'partlyCloudy',
    text: 'Mostly fair',
    min: 26,
    max: 33,
    rainChance: 22,
  },
]

export const airQualityInsights = [
  {
    title: 'Air Quality',
    value: 'AQI 62',
    status: 'Moderate',
    description: 'Sensitive groups should reduce long outdoor exertion.',
    icon: 'air',
  },
  {
    title: 'Pollen',
    value: 'Low',
    status: 'Comfortable',
    description: 'Grass pollen remains low, suitable for outdoor walks.',
    icon: 'leaf',
  },
]

export const weatherTip = {
  title: 'Weather Tip',
  text: 'Carry a compact umbrella tonight. Quick tropical showers are likely after 7 PM.',
}

export const savedCities = [
  {
    city: 'Manila',
    temp: 31,
    icon: 'partlyCloudy',
    summary: 'Warm and breezy',
    high: 34,
    low: 26,
  },
  {
    city: 'Davao',
    temp: 29,
    icon: 'rainy',
    summary: 'Light showers',
    high: 31,
    low: 25,
  },
  {
    city: 'Cebu',
    temp: 30,
    icon: 'cloudy',
    summary: 'Mostly cloudy',
    high: 33,
    low: 26,
  },
  {
    city: 'Panabo',
    temp: 28,
    icon: 'storm',
    summary: 'Thunder nearby',
    high: 30,
    low: 24,
  },
]

export const forecastTabs = ['Temperature', 'Rainfall', 'Wind']

export const forecastMetrics = {
  Temperature: [
    { label: 'Morning Avg', value: '27 C' },
    { label: 'Afternoon Peak', value: '34 C' },
    { label: 'Night Average', value: '26 C' },
  ],
  Rainfall: [
    { label: 'Daily Chance', value: '58%' },
    { label: 'Expected Burst', value: '4.2 mm' },
    { label: 'Storm Risk', value: 'Low' },
  ],
  Wind: [
    { label: 'Average Speed', value: '14 km/h' },
    { label: 'Direction', value: 'ESE' },
    { label: 'Gusts', value: '22 km/h' },
  ],
}

export const mapData = {
  layers: ['Precipitation', 'Temperature', 'Wind'],
  cities: [
    {
      name: 'Manila',
      lat: 14.5995,
      lon: 120.9842,
      temp: 31,
      condition: 'Partly cloudy',
      windDir: 'ESE',
      windSpeed: 14,
      pressure: 1010,
    },
    {
      name: 'Cebu',
      lat: 10.3157,
      lon: 123.8854,
      temp: 30,
      condition: 'Cloudy',
      windDir: 'ENE',
      windSpeed: 12,
      pressure: 1009,
    },
    {
      name: 'Davao',
      lat: 7.1907,
      lon: 125.4553,
      temp: 29,
      condition: 'Light rain',
      windDir: 'SE',
      windSpeed: 18,
      pressure: 1007,
    },
    {
      name: 'Panabo',
      lat: 7.3081,
      lon: 125.6844,
      temp: 28,
      condition: 'Thunder nearby',
      windDir: 'ESE',
      windSpeed: 20,
      pressure: 1008,
    },
  ],
  stats: [
    { label: 'Radar Activity', value: 'Moderate' },
    { label: 'Nearest Cell', value: '34 km West' },
    { label: 'Wind Direction', value: 'ESE 14 km/h' },
    { label: 'Sea-Level Pressure', value: '1010 hPa' },
  ],
}

export const aboutContent = {
  intro:
    'Weatherly is a modern weather experience focused on clarity, elegance, and confidence in daily planning.',
  mission:
    'Our mission is to make weather data feel understandable, beautiful, and useful in a single glance.',
  features: [
    'Current conditions designed for fast readability',
    'Smooth hourly and long-range forecast browsing',
    'Map-first weather intelligence with layered views',
    'Saved cities for quick daily checks',
  ],
  roadmap: [
    'Real-time weather API integration',
    'Severe weather push alerts',
    'Travel and event planning assistant',
    'Wearable and widget integrations',
  ],
}

