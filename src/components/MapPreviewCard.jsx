import L from 'leaflet'
import markerIcon2xUrl from 'leaflet/dist/images/marker-icon-2x.png'
import markerIconUrl from 'leaflet/dist/images/marker-icon.png'
import markerShadowUrl from 'leaflet/dist/images/marker-shadow.png'
import { MapPinned } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  Circle,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from 'react-leaflet'
import { getLayerStyle } from '../utils/mapLayers'

const markerIcon = new L.Icon({
  iconUrl: markerIconUrl,
  iconRetinaUrl: markerIcon2xUrl,
  shadowUrl: markerShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

function RecenterMap({ center }) {
  const map = useMap()
  map.setView(center, 7, { animate: true })
  return null
}

function MapPreviewCard({
  mapData,
  activeLayer: controlledActiveLayer,
  activeCityName: controlledActiveCityName,
  onActiveLayerChange,
  onActiveCityChange,
}) {
  const [uncontrolledLayer, setUncontrolledLayer] = useState(mapData.layers[0])
  const [uncontrolledCityName, setUncontrolledCityName] = useState(
    mapData.cities[0].name,
  )

  const activeLayer = controlledActiveLayer ?? uncontrolledLayer
  const activeCityName = controlledActiveCityName ?? uncontrolledCityName

  const activeCity = useMemo(
    () =>
      mapData.cities.find((city) => city.name === activeCityName) || mapData.cities[0],
    [activeCityName, mapData.cities],
  )

  const center = useMemo(() => [activeCity.lat, activeCity.lon], [activeCity.lat, activeCity.lon])

  const activeStyle = getLayerStyle(activeLayer)

  return (
    <div className="glass-card overflow-hidden p-5 md:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            OpenStreetMap Weather View
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-300">
            {activeLayer} Layer | {activeCity.name}
          </p>
        </div>
        <select
          value={activeCityName}
          onChange={(event) => {
            const next = event.target.value
            if (onActiveCityChange) {
              onActiveCityChange(next)
            } else {
              setUncontrolledCityName(next)
            }
          }}
          aria-label="Choose city"
          className="rounded-xl border border-white/60 bg-white/70 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-sky-400 focus-visible:ring-2 focus-visible:ring-sky-500/70 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
        >
          {mapData.cities.map((city) => (
            <option key={city.name} value={city.name}>
              {city.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {mapData.layers.map((layer) => (
          <button
            key={layer}
            type="button"
            onClick={() => {
              if (onActiveLayerChange) {
                onActiveLayerChange(layer)
              } else {
                setUncontrolledLayer(layer)
              }
            }}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 md:text-sm ${
              activeLayer === layer
                ? 'bg-slate-900 text-white dark:bg-sky-400 dark:text-slate-900'
                : 'border border-white/60 bg-white/65 text-slate-600 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10'
            }`}
          >
            {layer}
          </button>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-white/60 dark:border-white/10">
        <MapContainer
          center={center}
          zoom={7}
          scrollWheelZoom
          className="h-[380px] w-full"
        >
          <RecenterMap center={center} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {mapData.cities.map((city) => (
            <Marker key={city.name} position={[city.lat, city.lon]} icon={markerIcon}>
              <Popup>
                <div className="min-w-[140px]">
                  <p className="font-semibold">{city.name}</p>
                  <p>{city.condition}</p>
                  <p>{city.temp} C</p>
                </div>
              </Popup>
            </Marker>
          ))}

          <Circle
            center={center}
            pathOptions={{
              color: activeStyle.color,
              fillColor: activeStyle.fillColor,
              fillOpacity: activeStyle.fillOpacity,
            }}
            radius={activeStyle.radius}
          />
        </MapContainer>

        <div className="pointer-events-none absolute bottom-3 left-3 rounded-xl bg-slate-900/80 px-3 py-2 text-xs text-white shadow">
          <span className="inline-flex items-center gap-1">
            <MapPinned className="h-3.5 w-3.5" />
            {activeCity.name}: {activeCity.condition}
          </span>
        </div>
      </div>
    </div>
  )
}

export default MapPreviewCard
