<template>
  <AppCard title="Бюджет за месяц">
    <VList v-if="overruns.length" density="compact" class="py-0">
      <VListItem v-for="item in overruns" :key="item.id" class="px-0">
        <VListItemTitle class="text-body-medium">{{ item.categoryName }}</VListItemTitle>
        <VListItemSubtitle class="text-error">
          Перерасход: {{ formatCurrency(item.overrun) }}
        </VListItemSubtitle>
      </VListItem>
    </VList>
    <p v-else class="text-body-medium text-medium-emphasis mb-0">
      Перерасходов нет.
    </p>
  </AppCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AppCard from '@/ui/components/AppCard.vue'
import { useBudgetStore } from '@/store'
import { useCurrency } from '@/composables/useCurrency'

const budgetStore = useBudgetStore()
const { formatCurrency } = useCurrency()

const overruns = computed(() =>
  budgetStore.currentMonthBudgetsWithSpent.filter((b) => b.overrun > 0)
)
</script>
