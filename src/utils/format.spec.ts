import { describe, expect, it } from 'vitest'
import type { Country } from '@/api/diseaseSh'
import { escapeHtml, formatApiDate, toMapPoints, timeAgo } from './format'

const NOW = 1_700_000_000_000

describe('timeAgo', () => {
  it.each([
    [10, 'just now'],
    [120, '2 minutes ago'],
    [7200, '2 hours ago'],
    [172800, '2 days ago']
  ])('describes %i seconds as %s', (seconds, expected) => {
    expect(timeAgo(NOW - seconds * 1000, NOW)).toBe(expected)
  })
})

describe('toMapPoints', () => {
  const country = (lat: number | null) =>
    ({ country: 'X', cases: 5, countryInfo: { lat, long: 2 } }) as Country

  it('maps the position to lat and lon', () => {
    expect(toMapPoints([country(1)])[0]).toMatchObject({ lat: 1, lon: 2 })
  })

  it('leaves out countries without a position', () => {
    expect(toMapPoints([country(null)])).toEqual([])
  })
})

describe('formatApiDate', () => {
  it('reads the API date format', () => {
    expect(formatApiDate('7/21/25')).toBe('21 Jul 2025')
  })
})

describe('escapeHtml', () => {
  it('escapes markup', () => {
    expect(escapeHtml('<img "a">')).toBe('&lt;img &quot;a&quot;&gt;')
  })
})
