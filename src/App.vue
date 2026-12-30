<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
import GlobalMap from '@/components/GlobalMap.vue'
import StatsPanel from '@/components/StatsPanel.vue'
import { useCovidData } from '@/composables/useCovidData'

const { latest, countries, loading, failed, reload } = useCovidData()
</script>

<template>
  <v-app>
    <AppHeader :as-of="latest?.date" />
    <v-main>
      <v-container fluid class="content">
        <v-alert v-if="failed" type="error" variant="tonal">
          Some data could not be loaded.
          <template #append>
            <v-btn variant="text" :loading="loading" @click="reload">Retry</v-btn>
          </template>
        </v-alert>

        <StatsPanel :latest="latest" :loading="loading" />

        <v-card class="map-card" variant="flat" border>
          <GlobalMap v-if="countries.length" :countries="countries" />
          <v-skeleton-loader v-else-if="loading" type="image" />
          <p v-else class="pa-6 text-center">No map data to show.</p>
        </v-card>
      </v-container>
    </v-main>
    <AppFooter />
  </v-app>
</template>

<style scoped>
.content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.map-card {
  padding: 8px;
}
</style>
