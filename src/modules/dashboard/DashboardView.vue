<template>
  <div>
    <div class="d-flex flex-wrap align-center justify-space-between mb-4 gap-2">
      <h1 class="text-h4" data-testid="page-title">Дашборд</h1>
      <PeriodFilter />
    </div>
    <div data-testid="dashboard-stats">
    <VRow class="mb-6">
      <VCol cols="12" sm="6" md="4">
        <StatCard
          label="Доходы"
          :value="stats.totalIncome"
          icon="mdi-trending-up"
          color="success"
        />
      </VCol>
      <VCol cols="12" sm="6" md="4">
        <StatCard
          label="Расходы"
          :value="stats.totalExpense"
          icon="mdi-trending-down"
          color="error"
        />
      </VCol>
      <VCol cols="12" sm="6" md="4">
        <StatCard
          label="Баланс"
          :value="stats.balance"
          :icon="stats.balance >= 0 ? 'mdi-wallet' : 'mdi-alert'"
          :color="stats.balance >= 0 ? 'primary' : 'warning'"
        />
      </VCol>
    </VRow>
    </div>
    <VRow>
      <VCol cols="12" md="8">
        <AppCard title="Последние транзакции">
          <TransactionList
            :transactions="recentTransactions"
            :period="periodFilter.period.value"
            @delete="(id) => transactionsStore.remove(id)"
          />
        </AppCard>
      </VCol>
      <VCol cols="12" md="4">
        <component :is="BudgetSummaryComponent" v-if="BudgetSummaryComponent" />
      </VCol>
    </VRow>
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, shallowRef, provide } from 'vue'
import PeriodFilter from '@/ui/components/PeriodFilter.vue'
import { PERIOD_FILTER_KEY } from '@/composables/usePeriodFilter'
import StatCard from '@/ui/components/StatCard.vue'
import AppCard from '@/ui/components/AppCard.vue'
import TransactionList from '@/modules/transactions/components/TransactionList.vue'
import { useTransactionsStore } from '@/store'
import { usePeriodFilter } from '@/composables/usePeriodFilter'

const periodFilter = usePeriodFilter()
provide(PERIOD_FILTER_KEY, periodFilter)
const transactionsStore = useTransactionsStore()

const stats = computed(() => {
  const { start, end } = periodFilter.period.value
  return transactionsStore.getStatsByRange(start, end)
})

const recentTransactions = computed(() => {
  const { start, end } = periodFilter.period.value
  return transactionsStore
    .getFilteredByDateRange(start, end)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10)
})

// Async component для тяжёлого блока — загружается отдельным chunk
const BudgetSummaryComponent = shallowRef(
  defineAsyncComponent({
    loader: () => import('./components/DashboardBudgetSummary.vue'),
    delay: 100,
    timeout: 5000,
  })
)
</script>
