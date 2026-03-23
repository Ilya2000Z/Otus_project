<template>
  <div>
    <div class="d-flex flex-wrap align-center justify-space-between mb-4 gap-2">
      <h1 class="text-h4" data-testid="page-title">Транзакции</h1>
      <div class="d-flex align-center gap-2">
        <PeriodFilter />
        <VBtn :to="{ name: 'transaction-create' }" color="primary" prepend-icon="mdi-plus">
          Добавить
        </VBtn>
      </div>
    </div>
    <TransactionList
      :transactions="filteredTransactions"
      :period="periodFilter.period.value"
      @delete="onDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, provide } from 'vue'
import PeriodFilter from '@/ui/components/PeriodFilter.vue'
import { PERIOD_FILTER_KEY } from '@/composables/usePeriodFilter'
import TransactionList from './components/TransactionList.vue'
import { useTransactionsStore } from '@/store'
import { usePeriodFilter } from '@/composables/usePeriodFilter'

const periodFilter = usePeriodFilter()
provide(PERIOD_FILTER_KEY, periodFilter)
const transactionsStore = useTransactionsStore()

const filteredTransactions = computed(() => {
  const { start, end } = periodFilter.period.value
  return transactionsStore.getFilteredByDateRange(start, end)
})

provide('transactionsPeriod', periodFilter.period)

function onDelete(id: string) {
  transactionsStore.remove(id)
}
</script>
