<template>
  <VCard class="stat-card" :color="color" variant="tonal">
    <VCardText class="d-flex align-center pa-4">
      <VAvatar :color="color" variant="tonal" size="48" class="me-3">
        <VIcon :icon="icon" size="28" />
      </VAvatar>
      <div class="flex-grow-1">
        <div class="text-caption text-medium-emphasis">{{ label }}</div>
        <div class="text-h6 font-weight-bold">
          <slot name="value">{{ formatCurrency(value) }}</slot>
        </div>
      </div>
    </VCardText>
  </VCard>
</template>

<script setup lang="ts">
import { useCurrency } from '@/composables/useCurrency'

defineProps<{
  label: string
  value: number
  icon: string
  color?: string
}>()

const { formatCurrency } = useCurrency()
</script>

<style scoped>
.stat-card {
  transition: transform 0.2s ease;
}
.stat-card:hover {
  transform: translateY(-2px);
}
</style>
