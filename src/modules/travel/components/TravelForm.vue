<template>
  <VCard>
    <VCardTitle>Планирование поездки</VCardTitle>
    <VCardText>
      <VForm ref="formRef" @submit.prevent="handleSubmit">
        <VRow>
          <VCol cols="12" md="6">
            <VTextField
              v-model="store.startCity"
              label="Город отправления"
              placeholder="Москва"
              :rules="[v => !!v?.trim() || 'Введите город']"
              data-testid="travel-start-city"
            />
          </VCol>
          <VCol cols="12" md="6">
            <VTextField
              v-model="store.endCity"
              label="Город прибытия"
              placeholder="Санкт-Петербург"
              :rules="[v => !!v?.trim() || 'Введите город']"
              data-testid="travel-end-city"
            />
          </VCol>
          <VCol cols="12" md="6">
            <VTextField
              v-model.number="store.budget"
              type="number"
              label="Бюджет поездки (₽)"
              min="1"
              :rules="[v => v > 0 || 'Введите бюджет']"
              data-testid="travel-budget"
            />
          </VCol>
          <VCol cols="12" md="6">
            <VSelect
              v-model="store.transportType"
              :items="transportOptions"
              item-title="title"
              item-value="value"
              label="Тип поездки"
              data-testid="travel-transport"
            />
          </VCol>
          <template v-if="store.transportType === 'car'">
            <VCol cols="12" md="3">
              <VTextField
                v-model.number="fuelConsumption"
                type="number"
                label="Расход (л/100 км)"
                min="1"
                max="30"
                density="compact"
                @update:model-value="settingsStore.setFuelConsumption(Number($event))"
              />
            </VCol>
            <VCol cols="12" md="3">
              <VTextField
                v-model.number="fuelPrice"
                type="number"
                label="Цена топлива (₽/л)"
                min="1"
                density="compact"
                @update:model-value="settingsStore.setFuelPricePerLiter(Number($event))"
              />
            </VCol>
          </template>
          <VCol cols="12">
            <VAlert v-if="store.transportType === 'car'" density="compact" type="info" class="mt-2">
              По умолчанию: 8 л/100 км, 55 ₽/л. Можно изменить выше.
            </VAlert>
            <VAlert v-else density="compact" type="info" class="mt-2">
              Будет рассчитана примерная стоимость билетов по расстоянию.
            </VAlert>
          </VCol>
          <VCol cols="12">
            <VBtn
              type="submit"
              color="primary"
              :loading="store.loading"
              block
              data-testid="travel-plan-btn"
            >
              Построить план
            </VBtn>
          </VCol>
        </VRow>
      </VForm>
      <VAlert v-if="store.error" type="error" class="mt-3" dismissible>
        {{ store.error }}
      </VAlert>
    </VCardText>
  </VCard>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useTravelStore, useSettingsStore } from '@/store'
import type { TransportType } from '../types'

const store = useTravelStore()
const settingsStore = useSettingsStore()
const fuelConsumption = ref(settingsStore.settings.fuelConsumption ?? 8)
const fuelPrice = ref(settingsStore.settings.fuelPricePerLiter ?? 55)

onMounted(() => {
  fuelConsumption.value = settingsStore.settings.fuelConsumption ?? 8
  fuelPrice.value = settingsStore.settings.fuelPricePerLiter ?? 55
})

const formRef = ref<{ validate: () => Promise<{ valid: boolean }> } | null>(null)

const transportOptions = [
  { title: 'Общественный транспорт', value: 'public' as TransportType },
  { title: 'Личный автомобиль', value: 'car' as TransportType },
]

async function handleSubmit() {
  const { valid } = (await formRef.value?.validate()) ?? { valid: false }
  if (!valid) return
  await store.planTrip()
}
</script>
