<template>
  <AppCard title="Маршрут">
    <template v-if="route">
      <p class="text-body-2 mb-2">
        <strong>{{ startCity }}</strong> → <strong>{{ endCity }}</strong>
      </p>
      <VList density="compact">
        <VListItem>
          <template #prepend><VIcon icon="mdi-map-marker-distance" size="small" /></template>
          <VListItemTitle>Расстояние</VListItemTitle>
          <template #append>{{ route.distanceKm }} км</template>
        </VListItem>
        <VListItem v-if="route.durationMinutes">
          <template #prepend><VIcon icon="mdi-clock-outline" size="small" /></template>
          <VListItemTitle>Время в пути</VListItemTitle>
          <template #append>≈ {{ Math.round(route.durationMinutes / 60) }} ч</template>
        </VListItem>
      </VList>
      <p class="text-caption text-medium-emphasis mt-2">
        Карта маршрута доступна при подключении внешнего API (OpenRouteService / Mapbox).
      </p>
    </template>
    <template v-else>
      <p class="text-body-2 text-medium-emphasis">Введите города и нажмите «Построить план».</p>
    </template>
  </AppCard>
</template>

<script setup lang="ts">
import AppCard from '@/ui/components/AppCard.vue'
import type { RouteInfo } from '../types'

defineProps<{
  route: RouteInfo | null
  startCity: string
  endCity: string
}>()
</script>
