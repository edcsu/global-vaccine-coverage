import axios from 'axios'

const http = axios.create({ baseURL: 'https://disease.sh/v3/covid-19/', timeout: 30_000 })

export interface VaccineDay {
  total: number
  daily: number
  totalPerHundred: number
  dailyPerMillion: number
  date: string
}

export interface Country {
  country: string
  updated: number
  countryInfo: { iso2: string | null; lat: number | null; long: number | null; flag: string }
  cases: number
  todayCases: number
  deaths: number
  todayDeaths: number
  recovered: number
  todayRecovered: number
  active: number
  critical: number
  tests: number
}

export async function getVaccineTimeline(signal?: AbortSignal): Promise<VaccineDay[]> {
  const { data } = await http.get<VaccineDay[]>('vaccine/coverage', {
    params: { lastdays: 2, fullData: true },
    signal
  })
  return data
}

export async function getCountries(signal?: AbortSignal): Promise<Country[]> {
  const { data } = await http.get<Country[]>('countries', { signal })
  return data
}
