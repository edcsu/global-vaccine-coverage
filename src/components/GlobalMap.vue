<script setup lang="ts">
import mapData from '@highcharts/map-collection/custom/world.topo.json'
import Highcharts from 'highcharts'
import 'highcharts/modules/map'
import 'highcharts/modules/exporting'
import 'highcharts/modules/accessibility'
import { Chart } from 'highcharts-vue'
import { computed } from 'vue'
import { useTheme } from 'vuetify'
import type { Country } from '@/api/diseaseSh'
import { escapeHtml, formatNumber, toMapPoints, timeAgo } from '@/utils/format'

const props = defineProps<{ countries: Country[] }>()
const theme = useTheme()

function tooltip(country: Country) {
  const rows: [string, number][] = [
    ['Total cases', country.cases],
    ['Recovered', country.recovered],
    ['Active', country.active],
    ['Critical', country.critical],
    ['Tests', country.tests],
    ['Deaths', country.deaths],
    ['Recovered today', country.todayRecovered],
    ['Cases today', country.todayCases],
    ['Deaths today', country.todayDeaths]
  ]

  return [
    `<img src="${escapeHtml(country.countryInfo.flag)}" width="40" height="26" alt=""> <b>${escapeHtml(country.country)}</b>`,
    ...rows.map(([label, value]) => `${label}: <b>${formatNumber(value)}</b>`),
    `Updated: <b>${timeAgo(country.updated)}</b>`
  ].join('<br>')
}

const options = computed(() => {
  const { dark, colors } = theme.global.current.value
  const text = dark ? '#e6eaec' : '#1f2933'
  const button = { fill: colors.surface, stroke: text, style: { color: text } }

  return {
    chart: { map: mapData, backgroundColor: 'transparent' },
    title: { text: '' },
    credits: { style: { color: text } },
    legend: { enabled: false },
    mapNavigation: { enabled: true, buttonOptions: { verticalAlign: 'bottom', theme: button } },
    exporting: { buttons: { contextButton: { symbolStroke: text, theme: { fill: colors.surface } } } },
    // Keep the country shapes visible while a bubble is hovered.
    plotOptions: { series: { states: { inactive: { opacity: 1 } } } },
    tooltip: {
      useHTML: true,
      backgroundColor: colors.surface,
      style: { color: text },
      formatter(this: unknown) {
        // Highcharts calls this with the hovered point as `this`.
        const point = this as { options: { properties: Country } }
        return tooltip(point.options.properties)
      }
    },
    series: [
      {
        type: 'map',
        name: 'Countries',
        nullColor: dark ? '#2b353b' : '#dfe7e7',
        borderColor: colors.surface,
        enableMouseTracking: false
      },
      {
        type: 'mapbubble',
        name: 'Total COVID-19 cases',
        data: toMapPoints(props.countries),
        color: colors.primary,
        minSize: '1%',
        maxSize: '12%'
      }
    ]
  } as Highcharts.Options
})
</script>

<template>
  <Chart constructor-type="mapChart" :options="options" class="map" />
</template>

<style scoped>
.map {
  height: 68vh;
  min-height: 360px;
}

@media (max-width: 600px) {
  .map {
    height: 50vh;
    min-height: 260px;
  }
}
</style>
