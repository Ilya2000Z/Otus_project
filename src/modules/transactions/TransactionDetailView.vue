<template>
  <div v-if="transaction" class="transaction-detail">
    <div class="d-flex align-center mb-4">
      <VBtn icon="mdi-arrow-left" variant="text" @click="router.push({ name: 'transactions' })" />
      <h1 class="text-h4 ms-2">Операция</h1>
      <VSpacer />
      <VBtn
        :to="{ name: 'transaction-edit', params: { id: transaction.id } }"
        color="primary"
        variant="tonal"
      >
        Редактировать
      </VBtn>
    </div>
    <VCard>
      <VCardText class="pa-6">
        <div class="d-flex align-center mb-4">
          <VAvatar :color="category?.color ?? 'grey'" size="56" class="me-4">
            <VIcon :icon="category?.icon ?? 'mdi-cash'" size="32" />
          </VAvatar>
          <div>
            <div class="text-h5 font-weight-bold" :class="transaction.type === 'income' ? 'text-success' : 'text-error'">
              {{ transaction.type === 'income' ? '+' : '−' }}{{ formatCurrency(transaction.amount) }}
            </div>
            <div class="text-body-large text-medium-emphasis">{{ category?.name ?? '—' }}</div>
          </div>
        </div>
        <VDivider class="my-4" />
        <VList density="compact">
          <VListItem>
            <VListItemTitle>Дата</VListItemTitle>
            <VListItemSubtitle>{{ formatDisplayDate(transaction.date) }}</VListItemSubtitle>
          </VListItem>
          <VListItem v-if="transaction.description">
            <VListItemTitle>Описание</VListItemTitle>
            <VListItemSubtitle>{{ transaction.description }}</VListItemSubtitle>
          </VListItem>
        </VList>
      </VCardText>
    </VCard>
  </div>
  <VAlert v-else type="error" class="mt-4">Операция не найдена.</VAlert>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTransactionsStore, useCategoriesStore } from '@/store'
import { useCurrency } from '@/composables/useCurrency'
import { formatDisplayDate } from '@/core/utils/date'

const route = useRoute()
const router = useRouter()
const transactionsStore = useTransactionsStore()
const categoriesStore = useCategoriesStore()
const { formatCurrency } = useCurrency()

const transaction = computed(() =>
  transactionsStore.getById(route.params.id as string)
)
const category = computed(() =>
  transaction.value ? categoriesStore.getById(transaction.value.categoryId) : undefined
)
</script>
