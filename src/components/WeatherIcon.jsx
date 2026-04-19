import {
  Cloud,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSun,
  Droplets,
  Eye,
  Gauge,
  Leaf,
  MoonStar,
  Sparkles,
  Sun,
  SunDim,
  Sunrise,
  Wind,
} from 'lucide-react'

const iconMap = {
  sunny: Sun,
  partlyCloudy: CloudSun,
  cloudy: Cloud,
  rainy: CloudRain,
  storm: CloudLightning,
  nightClear: MoonStar,
  nightCloudy: CloudMoon,
  humidity: Droplets,
  wind: Wind,
  uv: SunDim,
  pressure: Gauge,
  visibility: Eye,
  sunrise: Sunrise,
  air: Sparkles,
  leaf: Leaf,
}

function WeatherIcon({ icon, className = 'h-6 w-6' }) {
  const Icon = iconMap[icon] || Sun
  return <Icon className={className} aria-hidden="true" />
}

export default WeatherIcon
