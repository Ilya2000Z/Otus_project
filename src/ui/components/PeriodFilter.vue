<template>
  <div class="period-filter d-flex align-center gap-2">
    <VBtn icon="mdi-chevron-left" variant="text" size="small" @click="filter.prevMonth()" />
    <VBtn variant="tonal" size="small" @click="filter.setCurrentMonth()">
      {{ filter.periodLabel }}
    </VBtn>
    <VBtn icon="mdi-chevron-right" variant="text" size="small" @click="filter.nextMonth()" />
  </div>
</template>

<script setup lang="ts">
import { inject, computed } from 'vue'
import { usePeriodFilter, PERIOD_FILTER_KEY } from '@/composables/usePeriodFilter'

const injected = inject(PERIOD_FILTER_KEY, null)
const fallback = usePeriodFilter()
const filter = computed(() => injected ?? fallback)

defineExpose({
  get period() {
    return filter.value.period
  },
  get periodLabel() {
    return filter.value.periodLabel
  },
  prevMonth: () => filter.value.prevMonth(),
  nextMonth: () => filter.value.nextMonth(),
  setCurrentMonth: () => filter.value.setCurrentMonth(),
})
</script>
