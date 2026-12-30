// @vitest-environment jsdom
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent } from 'vue'
import { getCountries, getVaccineTimeline } from '@/api/diseaseSh'
import { REFRESH_MS, useCovidData } from './useCovidData'

vi.mock('@/api/diseaseSh', () => ({ getCountries: vi.fn(), getVaccineTimeline: vi.fn() }))

function setup() {
  let data!: ReturnType<typeof useCovidData>
  const wrapper = mount(
    defineComponent({
      setup() {
        data = useCovidData()
        return () => null
      }
    })
  )
  return { data, wrapper }
}

describe('useCovidData', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.mocked(getVaccineTimeline).mockReset().mockResolvedValue([])
    vi.mocked(getCountries).mockReset().mockResolvedValue([])
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('loads once on mount', async () => {
    setup()
    await flushPromises()

    expect(getCountries).toHaveBeenCalledTimes(1)
  })

  it('flags a failure and keeps the old data', async () => {
    vi.mocked(getCountries).mockResolvedValueOnce([{ country: 'X' } as never])
    const { data } = setup()
    await flushPromises()
    vi.mocked(getCountries).mockRejectedValue(new Error('down'))

    await data.reload()

    expect(data.failed.value).toBe(true)
    expect(data.countries.value).toHaveLength(1)
  })

  it('refreshes on a timer until unmounted', async () => {
    const { wrapper } = setup()
    await vi.advanceTimersByTimeAsync(REFRESH_MS)
    wrapper.unmount()

    await vi.advanceTimersByTimeAsync(REFRESH_MS)

    expect(getCountries).toHaveBeenCalledTimes(2)
  })
})
