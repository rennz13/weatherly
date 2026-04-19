export function formatTemperature(value, unit = 'celsius') {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '--'
  }

  const converted =
    unit === 'fahrenheit' ? Math.round((value * 9) / 5 + 32) : Math.round(value)

  return `${converted}\u00b0`
}

export function formatLocalTimeLabel(value, timeFormat = '12h') {
  if (!value || timeFormat === '12h') {
    return value
  }

  return value
    .replace(/\b(\d{1,2}):(\d{2})\s?(AM|PM)\b/i, (match, hh, mm, suffix) => {
      let hour = Number(hh)
      if (suffix.toUpperCase() === 'AM' && hour === 12) {
        hour = 0
      } else if (suffix.toUpperCase() === 'PM' && hour !== 12) {
        hour += 12
      }
      return `${String(hour).padStart(2, '0')}:${mm}`
    })
}
