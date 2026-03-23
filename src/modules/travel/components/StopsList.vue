<template>
  <AppCard title="Точки остановок">
    <template v-if="stops.length">
      <VList density="compact">
        <VListItem
          v-for="stop in stops"
          :key="stop.id"
          class="place-card"
        >
          <template #prepend>
            <VIcon :icon="stopIcon(stop.type)" size="small" />
          </template>
          <VListItemTitle>{{ stop.name }}</VListItemTitle>
          <template #append>
            <span v-if="stop.estimatedCost" class="text-caption">
              {{ $formatCurrency(stop.estimatedCost) }}
            </span>
          </template>
        </VListItem>
      </VList>
    </template>
    <template v-else>
      <p class="text-body-2 text-medium-emphasis">Остановки появятся после построения плана.</p>
    </template>
  </AppCard>
</template>

<script setup lang="ts">
import AppCard from '@/ui/components/AppCard.vue'
import type { Stop } from '../types'

defineProps<{ stops: Stop[] }>()

function stopIcon(type: Stop['type']) {
  switch (type) {
    case 'gas_station': return 'mdi-gas-station'
    case 'station': return 'mdi-train-car'
    case 'cafe': return 'mdi-coffee'
    default: return 'mdi-map-marker'
  }
}
</script>
