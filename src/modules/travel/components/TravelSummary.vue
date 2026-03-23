<template>
  <AppCard title="Итоги поездки">
    <VList density="compact">
      <VListItem>
        <template #prepend>
          <VIcon icon="mdi-cash" size="small" />
        </template>
        <VListItemTitle>Бюджет</VListItemTitle>
        <template #append>
          <span class="font-weight-medium">{{ $formatCurrency(budget) }}</span>
        </template>
      </VListItem>
      <VListItem>
        <template #prepend>
          <VIcon icon="mdi-road" size="small" />
        </template>
        <VListItemTitle>Транспорт</VListItemTitle>
        <template #append>
          {{ $formatCurrency(transportCost + fuelCost) }}
        </template>
      </VListItem>
      <VListItem>
        <template #prepend>
          <VIcon icon="mdi-food" size="small" />
        </template>
        <VListItemTitle>Перекусы (≈10%)</VListItemTitle>
        <template #append>
          {{ $formatCurrency(snacksBudget) }}
        </template>
      </VListItem>
      <VListItem>
        <template #prepend>
          <VIcon icon="mdi-summary" size="small" />
        </template>
        <VListItemTitle>Итого запланировано</VListItemTitle>
        <template #append>
          <span class="font-weight-medium">{{ $formatCurrency(totalCost) }}</span>
        </template>
      </VListItem>
      <VListItem>
        <template #prepend>
          <VIcon :icon="isOverBudget ? 'mdi-alert' : 'mdi-wallet'" size="small" />
        </template>
        <VListItemTitle>Остаток</VListItemTitle>
        <template #append>
          <span :class="isOverBudget ? 'text-error' : 'text-success font-weight-medium'">
            {{ $formatCurrency(remainingBudget) }}
          </span>
        </template>
      </VListItem>
    </VList>
  </AppCard>
</template>

<script setup lang="ts">
import AppCard from '@/ui/components/AppCard.vue'

defineProps<{
  budget: number
  transportCost: number
  fuelCost: number
  snacksBudget: number
  totalCost: number
  remainingBudget: number
  isOverBudget: boolean
}>()
</script>
