import type { Country } from '@/api/diseaseSh'

const numberFormat = new Intl.NumberFormat('en-US')

export const formatNumber = (value: number) => numberFormat.format(value)

const MINUTE = 60
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const relativeFormat = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

export function timeAgo(timestamp: number, now = Date.now()) {
  const seconds = Math.round((now - timestamp) / 1000)

  if (seconds < MINUTE) return 'just now'
  if (seconds < HOUR) return relativeFormat.format(-Math.floor(seconds / MINUTE), 'minute')
  if (seconds < DAY) return relativeFormat.format(-Math.floor(seconds / HOUR), 'hour')
  return relativeFormat.format(-Math.floor(seconds / DAY), 'day')
}

/** The API sends dates as month/day/2-digit-year, for example "7/21/25". */
export function formatApiDate(value: string) {
  const [month, day, year] = value.split('/').map(Number)
  return new Date(2000 + year, month - 1, day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

export function escapeHtml(value: string) {
  const entities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }
  return value.replace(/[&<>"']/g, (char) => entities[char])
}

/** Turns countries into map points. Countries without a position are left out. */
export function toMapPoints(countries: Country[]) {
  return countries.flatMap((country) => {
    const { lat, long } = country.countryInfo
    if (typeof lat !== 'number' || typeof long !== 'number') return []

    return [
      {
        name: country.country,
        z: country.cases,
        lat,
        lon: long,
        properties: country
      }
    ]
  })
}
