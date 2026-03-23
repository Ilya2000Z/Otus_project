<template>
  <VCard>
    <VCardText class="pa-0">
      <VList v-if="transactions.length" class="py-0">
        <TransitionGroup name="list" tag="div" class="v-list">
          <TransactionListItem
            v-for="tx in transactions"
            :key="tx.id"
            :transaction="tx"
            :category="getCategory(tx.categoryId)"
            @click="goToDetail(tx.id)"
            @delete="(id) => $emit('delete', id)"
          />
        </TransitionGroup>
      </VList>
      <VAlert v-else type="info" variant="tonal" class="ma-4">
        Нет транзакций за выбранный период.
      </VAlert>
    </VCardText>
  </VCard>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCategoriesStore } from '@/store'
import type { Transaction } from '@/core/types'
import type { Category } from '@/core/types'
import TransactionListItem from './TransactionListItem.vue'

defineProps<{
  transactions: Transaction[]
  period?: { start: string; end: string }
}>()

defineEmits<{ delete: [id: string] }>()
const router = useRouter()
const categoriesStore = useCategoriesStore()

function getCategory(id: string): Category | undefined {
  return categoriesStore.getById(id)
}

function goToDetail(id: string) {
  router.push({ name: 'transaction-detail', params: { id } })
}
</script>
