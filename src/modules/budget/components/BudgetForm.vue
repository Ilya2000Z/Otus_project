<template>
  <VCard>
    <VCardTitle>Добавить лимит</VCardTitle>
    <VCardText>
      <VForm ref="formRef" @submit.prevent="handleSubmit">
        <VRow>
          <VCol cols="12" md="6">
            <VSelect
              v-model="categoryId"
              :items="expenseCategories"
              item-title="name"
              item-value="id"
              label="Категория"
              :rules="[v => !!v || 'Выберите категорию']"
              data-testid="budget-select-category"
            />
          </VCol>
          <VCol cols="12" md="4">
            <VTextField
              v-model.number="amount"
              type="number"
              label="Лимит (₽)"
              min="1"
              :rules="[v => (v > 0) || 'Введите сумму']"
              data-testid="budget-input-amount"
            />
          </VCol>
          <VCol cols="12" md="2" class="d-flex align-center">
            <VBtn type="submit" color="primary" block data-testid="budget-btn-add">Добавить</VBtn>
          </VCol>
        </VRow>
      </VForm>
    </VCardText>
  </VCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useBudgetStore, useCategoriesStore } from '@/store'
import { getCurrentMonthRange } from '@/core/utils/date'

const emit = defineEmits<{ saved: [] }>()
const formRef = ref<{ validate: () => Promise<{ valid: boolean }> } | null>(null)
const budgetStore = useBudgetStore()
const categoriesStore = useCategoriesStore()

const categoryId = ref('')
const amount = ref(0)

const expenseCategories = computed(() => categoriesStore.getByType('expense'))

async function handleSubmit() {
  const { valid } = await formRef.value?.validate() ?? { valid: false }
  if (!valid) return
  const { start, end } = getCurrentMonthRange()
  budgetStore.add({
    categoryId: categoryId.value,
    amount: Number(amount.value),
    period: 'month',
    startDate: start,
    endDate: end,
  })
  categoryId.value = ''
  amount.value = 0
  emit('saved')
}
</script>
