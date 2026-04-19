export const mapLayerStyles = {
  Precipitation: {
    color: '#0ea5e9',
    fillColor: '#38bdf8',
    fillOpacity: 0.24,
    radius: 32000,
  },
  Temperature: {
    color: '#fb923c',
    fillColor: '#fdba74',
    fillOpacity: 0.22,
    radius: 27000,
  },
  Wind: {
    color: '#6366f1',
    fillColor: '#818cf8',
    fillOpacity: 0.2,
    radius: 30000,
  },
}

export function getLayerStyle(layerName) {
  return mapLayerStyles[layerName] || mapLayerStyles.Precipitation
}
