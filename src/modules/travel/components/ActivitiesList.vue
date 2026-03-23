<template>
  <AppCard title="Активности в городе назначения">
    <template v-if="activities.length">
      <VList density="compact">
        <VListItem
          v-for="activity in activities"
          :key="activity.id"
          class="place-card"
        >
          <template #prepend>
            <VIcon :icon="activityIcon(activity.type)" size="small" />
          </template>
          <VListItemTitle>{{ activity.name }}</VListItemTitle>
          <template #append>
            <span class="text-caption">{{ $formatCurrency(activity.estimatedCost) }}</span>
            <VChip v-if="activity.rating" size="x-small" class="ml-1" color="primary" variant="tonal">
              {{ activity.rating }}
            </VChip>
          </template>
        </VListItem>
      </VList>
    </template>
    <template v-else>
      <p class="text-body-2 text-medium-emphasis">
        Активности появятся после построения плана (в пределах остатка бюджета).
      </p>
    </template>
  </AppCard>
</template>

<script setup lang="ts">
import AppCard from '@/ui/components/AppCard.vue'
import type { Activity } from '../types'

defineProps<{ activities: Activity[] }>()

function activityIcon(type: Activity['type']) {
  switch (type) {
    case 'museum': return 'mdi-domain'
    case 'restaurant': return 'mdi-silverware-fork-knife'
    case 'attraction': return 'mdi-temple-buddhist'
    case 'cafe': return 'mdi-coffee'
    default: return 'mdi-star'
  }
}
</script>
