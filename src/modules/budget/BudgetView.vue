<template>
  <div>
    <h1 class="text-h4 mb-4" data-testid="page-title">Планирование бюджета</h1>
    <p class="text-body-large text-medium-emphasis mb-4">
      Установите лимиты по категориям расходов на текущий месяц. При перерасходе сумма будет выделена.
    </p>
    <BudgetForm @saved="() => {}" />
    <VCard class="mt-6">
      <VCardTitle>Текущие лимиты</VCardTitle>
      <VCardText class="pa-0">
        <VList>
          <VListItem
            v-for="item in budgetStore.currentMonthBudgetsWithSpent"
            :key="item.id"
            :class="{ 'bg-error-container': item.overrun > 0 }"
          >
            <VListItemTitle>{{ item.categoryName }}</VListItemTitle>
            <VListItemSubtitle>
              Потрачено: {{ formatCurrency(item.spent) }} / Лимит: {{ formatCurrency(item.amount) }}
              <span v-if="item.overrun > 0" class="text-error font-weight-medium">
                (перерасход {{ formatCurrency(item.overrun) }})
              </span>
            </VListItemSubtitle>
            <template #append>
              <VBtn
                icon="mdi-delete-outline"
                variant="text"
                size="small"
                @click="budgetStore.remove(item.id)"
              />
            </template>
          </VListItem>
        </VList>
        <VAlert v-if="!budgetStore.currentMonthBudgetsWithSpent.length" type="info" variant="tonal" class="ma-4">
          Нет запланированных лимитов. Добавьте бюджет выше.
        </VAlert>
      </VCardText>
    </VCard>
  </div>
</template>

<script setup lang="ts">
import { useBudgetStore } from '@/store'
import { useCurrency } from '@/composables/useCurrency'
import BudgetForm from './components/BudgetForm.vue'

const budgetStore = useBudgetStore()
const { formatCurrency } = useCurrency()
</script>
