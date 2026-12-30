<script setup lang="ts">
import { computed } from 'vue'
import type { VaccineDay } from '@/api/diseaseSh'
import StatCard from './StatCard.vue'

const props = defineProps<{ latest?: VaccineDay; loading: boolean }>()

// The API now sends 0 for figures it no longer tracks, so those cards are hidden.
const cards = computed(() => {
  const day = props.latest
  if (!day) return []

  return [
    { label: 'Total doses given', value: day.total, icon: 'mdi-shield-check' },
    { label: 'Doses per hundred people', value: day.totalPerHundred, icon: 'mdi-account-multiple' },
    { label: 'Daily doses', value: day.daily, icon: 'mdi-shield-plus' },
    { label: 'Daily doses per million', value: day.dailyPerMillion, icon: 'mdi-account-group' }
  ].filter((card) => card.value > 0)
})
</script>

<template>
  <section class="stats" aria-label="Global summary">
    <StatCard v-for="card in cards" :key="card.label" v-bind="card" />
    <v-skeleton-loader v-if="!latest && loading" type="list-item-two-line" />
  </section>
</template>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 16px;
}
</style>
