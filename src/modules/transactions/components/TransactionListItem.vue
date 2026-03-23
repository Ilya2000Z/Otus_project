<template>
  <VListItem
    :to="{ name: 'transaction-detail', params: { id: transaction.id } }"
    class="transaction-list-item"
    lines="two"
  >
    <template #prepend>
      <VAvatar :color="category?.color ?? 'grey'" variant="tonal" size="40">
        <VIcon :icon="category?.icon ?? 'mdi-cash'" />
      </VAvatar>
    </template>
    <VListItemTitle>{{ category?.name ?? '—' }}</VListItemTitle>
    <VListItemSubtitle>{{ transaction.description || formatDisplayDate(transaction.date) }}</VListItemSubtitle>
    <template #append>
      <span
        class="text-body-large font-weight-medium"
        :class="transaction.type === 'income' ? 'text-success' : 'text-error'"
      >
        {{ transaction.type === 'income' ? '+' : '−' }}{{ formatCurrency(transaction.amount) }}
      </span>
      <VBtn
        icon="mdi-delete-outline"
        variant="text"
        size="small"
        color="error"
        @click.prevent.stop="$emit('delete', transaction.id)"
      />
    </template>
  </VListItem>
</template>

<script setup lang="ts">
import type { Transaction } from '@/core/types'
import type { Category } from '@/core/types'
import { useCurrency } from '@/composables/useCurrency'
import { formatDisplayDate } from '@/core/utils/date'

defineProps<{
  transaction: Transaction
  category: Category | undefined
}>()

defineEmits<{ delete: [id: string] }>()
const { formatCurrency } = useCurrency()
</script>

<style scoped>
.transaction-list-item {
  border-bottom: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}
.transaction-list-item:last-child {
  border-bottom: none;
}
</style>
