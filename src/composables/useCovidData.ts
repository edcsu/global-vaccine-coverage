import { onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { getCountries, getVaccineTimeline, type Country, type VaccineDay } from '@/api/diseaseSh'

export const REFRESH_MS = 10 * 60 * 1000

export function useCovidData() {
  const latest = shallowRef<VaccineDay>()
  const countries = shallowRef<Country[]>([])
  const loading = ref(false)
  const failed = ref(false)
  let controller: AbortController | undefined
  let timer: ReturnType<typeof setInterval> | undefined

  async function load() {
    controller?.abort()
    const current = new AbortController()
    controller = current
    loading.value = true

    // Old data stays on screen while we reload, and one failed call does not hide the other.
    const [timeline, list] = await Promise.allSettled([
      getVaccineTimeline(current.signal),
      getCountries(current.signal)
    ])
    if (current.signal.aborted) return

    if (timeline.status === 'fulfilled') latest.value = timeline.value.at(-1)
    if (list.status === 'fulfilled') countries.value = list.value
    failed.value = timeline.status === 'rejected' || list.status === 'rejected'
    loading.value = false
  }

  onMounted(() => {
    void load()
    timer = setInterval(load, REFRESH_MS)
  })

  onUnmounted(() => {
    clearInterval(timer)
    controller?.abort()
  })

  return { latest, countries, loading, failed, reload: load }
}
