<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from 'vuetify'
import VirusIcon from '@/Icons/VirusComponent.vue'
import { saveTheme } from '@/plugins/vuetify'
import { formatApiDate } from '@/utils/format'

defineProps<{ asOf?: string }>()

const theme = useTheme()
const isDark = computed(() => theme.global.current.value.dark)

function toggleTheme() {
  const next = isDark.value ? 'light' : 'dark'
  theme.change(next)
  saveTheme(next)
}

const links = [
  {
    label: 'Connect on LinkedIn',
    icon: 'mdi-linkedin',
    href: 'https://www.linkedin.com/in/ssewannonda-keith-edwin-443303129'
  },
  { label: 'Follow on Twitter', icon: 'mdi-twitter', href: 'https://twitter.com/skeith696' }
]
</script>

<template>
  <v-app-bar flat border>
    <VirusIcon class="logo" aria-hidden="true" />
    <div class="ml-3">
      <h1 class="heading title">COVID-19 Vaccine Coverage</h1>
      <p v-if="asOf" class="as-of">Data as of {{ formatApiDate(asOf) }}</p>
    </div>

    <v-spacer />

    <v-btn
      v-for="link in links"
      :key="link.href"
      :href="link.href"
      :aria-label="link.label"
      :title="link.label"
      :icon="link.icon"
      size="small"
      target="_blank"
      rel="noopener noreferrer"
    />
    <v-btn
      :icon="isDark ? 'mdi-white-balance-sunny' : 'mdi-weather-night'"
      :aria-label="isDark ? 'Use light theme' : 'Use dark theme'"
      @click="toggleTheme"
    />
  </v-app-bar>
</template>

<style scoped>
.logo {
  flex: none;
  width: 32px;
  height: 32px;
  margin-left: 16px;
}

.title {
  font-size: clamp(0.8rem, 3.2vw, 1.2rem);
  line-height: 1.3;
}

.as-of {
  font-size: 0.8rem;
  opacity: 0.7;
}
</style>
