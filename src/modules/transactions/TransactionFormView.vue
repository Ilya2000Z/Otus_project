<template>
  <div>
    <h1 class="text-h4 mb-4">{{ isEdit ? 'Редактирование операции' : 'Новая операция' }}</h1>
    <TransactionForm
      v-if="(isEdit && transaction) || !isEdit"
      :model-value="formModel"
      :mode="isEdit ? 'edit' : 'create'"
      :transaction-id="route.params.id as string"
      @submit="onSubmit"
      @cancel="goBack"
    />
    <VAlert v-else type="warning" class="mt-4">Операция не найдена.</VAlert>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTransactionsStore } from '@/store'
import TransactionForm from './components/TransactionForm.vue'
import type { Transaction } from '@/core/types'

const route = useRoute()
const router = useRouter()
const transactionsStore = useTransactionsStore()

const isEdit = computed(() => !!route.params.id && route.name === 'transaction-edit')
const transaction = computed(() =>
  route.params.id ? transactionsStore.getById(route.params.id as string) : null
)

const formModel = computed((): Partial<Transaction> | null => {
  if (!transaction.value) return null
  const t = transaction.value
  return {
    amount: t.amount,
    type: t.type,
    categoryId: t.categoryId,
    description: t.description,
    date: t.date,
  }
})

function onSubmit(payload: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) {
  if (isEdit.value && route.params.id) {
    const updated = transactionsStore.update(route.params.id as string, payload)
    if (updated) router.push({ name: 'transaction-detail', params: { id: route.params.id } })
  } else {
    const created = transactionsStore.add(payload)
    router.push({ name: 'transaction-detail', params: { id: created.id } })
  }
}

function goBack() {
  router.back()
}
</script>
