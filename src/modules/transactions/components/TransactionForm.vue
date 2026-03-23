<template>
  <VCard>
    <VCardText>
      <VForm ref="formRef" @submit.prevent="handleSubmit" v-bind="formBind">
        <VRow>
          <VCol cols="12" md="6">
            <VSelect
              v-model="local.type"
              :items="typeItems"
              item-title="title"
              item-value="value"
              label="Тип операции"
              :rules="[rules.required]"
              data-testid="select-type"
              @update:model-value="onTypeChange"
            />
          </VCol>
          <VCol cols="12" md="6">
            <VSelect
              v-model="local.categoryId"
              :items="categoryItems"
              item-title="name"
              item-value="id"
              label="Категория"
              :rules="[rules.required]"
              data-testid="select-category"
            >
              <template #item="{ props, item }">
                <VListItem v-bind="props" :title="item.raw.name">
                  <template #prepend>
                    <VAvatar :color="item.raw.color" size="24" class="me-2" />
                  </template>
                </VListItem>
              </template>
            </VSelect>
          </VCol>
          <VCol cols="12" md="6">
            <VTextField
              v-model.number="local.amount"
              type="number"
              label="Сумма"
              min="0"
              step="0.01"
              :rules="[rules.required, rules.positive]"
              data-testid="input-amount"
            />
          </VCol>
          <VCol cols="12" md="6">
            <VTextField
              v-model="local.date"
              type="date"
              label="Дата"
              :rules="[rules.required]"
            />
          </VCol>
          <VCol cols="12">
            <VTextField
              v-model="local.description"
              label="Описание"
              placeholder="Необязательно"
              clearable
            />
          </VCol>
        </VRow>
        <div class="d-flex gap-2 mt-4">
          <VBtn type="submit" color="primary" data-testid="btn-submit">{{ mode === 'edit' ? 'Сохранить' : 'Добавить' }}</VBtn>
          <VBtn variant="outlined" @click="$emit('cancel')">Отмена</VBtn>
        </div>
      </VForm>
    </VCardText>
  </VCard>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Transaction, TransactionType } from '@/core/types'
import { useCategoriesStore } from '@/store'

const props = withDefaults(
  defineProps<{
    modelValue: Partial<Transaction> | null
    mode: 'create' | 'edit'
    transactionId?: string
  }>(),
  { transactionId: '' }
)

const emit = defineEmits<{
  submit: [payload: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>]
  cancel: []
}>()

const formRef = ref<{ validate: () => Promise<{ valid: boolean }> } | null>(null)
const categoriesStore = useCategoriesStore()

const typeItems = [
  { title: 'Доход', value: 'income' as const },
  { title: 'Расход', value: 'expense' as const },
]

const local = ref({
  type: 'expense' as TransactionType,
  categoryId: '',
  amount: 0,
  description: '',
  date: new Date().toISOString().slice(0, 10),
})

watch(
  () => props.modelValue,
  (v) => {
    if (v) {
      local.value = {
        type: v.type ?? 'expense',
        categoryId: v.categoryId ?? '',
        amount: v.amount ?? 0,
        description: v.description ?? '',
        date: v.date ?? new Date().toISOString().slice(0, 10),
      }
    }
  },
  { immediate: true }
)

const categoryItems = computed(() =>
  categoriesStore.getByType(local.value.type)
)

function onTypeChange() {
  const first = categoriesStore.getByType(local.value.type)[0]
  local.value.categoryId = first?.id ?? ''
}

const rules = {
  required: (v: unknown) => !!v || 'Обязательное поле',
  positive: (v: number) => (v > 0) || 'Сумма должна быть больше 0',
}

const formBind = {
  'onUpdate:modelValue': () => {},
}

async function handleSubmit() {
  const { valid } = await formRef.value?.validate() ?? { valid: false }
  if (!valid) return
  emit('submit', {
    type: local.value.type,
    categoryId: local.value.categoryId,
    amount: Number(local.value.amount),
    description: local.value.description.trim(),
    date: local.value.date,
  })
}
</script>
