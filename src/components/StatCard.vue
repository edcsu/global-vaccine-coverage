<script setup lang="ts">
import { formatNumber } from '@/utils/format'

defineProps<{ label: string; value: number; icon: string }>()
</script>

<template>
  <v-card variant="flat" border class="d-flex align-center pa-4 ga-4">
    <v-icon :icon="icon" color="primary" size="32" />
    <div>
      <p class="label">{{ label }}</p>
      <p class="heading value">{{ formatNumber(value) }}</p>
    </div>
  </v-card>
</template>

<style scoped>
.label {
  font-size: 0.85rem;
  opacity: 0.7;
}

.value {
  font-size: 1.4rem;
  font-weight: 700;
}
</style>
