---
marp: true
theme: default
paginate: true
backgroundColor: #fff
style: |
  section { font-size: 28px; }
  pre { font-size: 18px; }
  code { font-size: 20px; }
---

# MoneyFlow
## Финансовый трекер и планирование путешествий

**SPA на Vue 3 • Pinia • TypeScript • PWA**

---

# О проекте

- **Финансовый трекер**: доходы, расходы, бюджет по категориям
- **Модуль «Путешествия»**: маршрут, транспорт, перекусы, активности в городе
- **Frontend-only**: данные в LocalStorage, внешние API через сервисный слой (с mock fallback)
- **Расширяемая платформа**: изолированные модули (transactions, budget, travel)

---

# Стек

| Категория | Технологии |
|-----------|------------|
| Фреймворк | Vue 3 (Composition API, `<script setup>`) |
| Состояние | Pinia |
| Роутинг | Vue Router |
| UI | Vuetify 3 |
| Сборка | Vite, TypeScript |
| PWA | vite-plugin-pwa |

---

# Структура проекта

```
src/
├── core/           # Типы, константы, утилиты, плагины
├── store/          # Pinia: transactions, budget, categories, settings, travel
├── router/
├── composables/    # useCurrency, usePeriodFilter
├── ui/             # AppLayout, AppHeader, AppCard, StatCard
└── modules/
    ├── transactions/
    ├── budget/
    ├── dashboard/
    └── travel/     # TravelView, components, services, store
```

---

# Архитектура: Store (Pinia)

- Один store на домен; производные данные — в getters/функциях, не в state
- Персистентность в LocalStorage после каждой мутации

```ts
// transactions.store.ts (фрагмент)
const loadTransactions = (): Transaction[] =>
  readFromStorage<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, [])

export const useTransactionsStore = defineStore('transactions', () => {
  const items = ref<Transaction[]>(loadTransactions())

  function persist() {
    writeToStorage(STORAGE_KEYS.TRANSACTIONS, items.value)
  }

  function getFilteredByDateRange(start: string, end: string): Transaction[] {
    return items.value.filter((t) => isDateInRange(t.date, start, end))
  }
  // add, update, remove...
})
```

---

# Роутинг и lazy-load

- Lazy-loaded страницы: `() => import('@/modules/...')`
- Детальные маршруты с `params`: `transactions/:id`, `transactions/:id/edit`

```ts
// router/index.ts (фрагмент)
{
  path: 'travel',
  name: 'travel',
  component: () => import('@/modules/travel/TravelView.vue'),
  meta: { title: 'Путешествия' },
}
```

---

# Модуль «Путешествия»: идея

- Город отправления / прибытия, бюджет, тип поездки (транспорт / авто)
- **План поездки**: маршрут (расстояние, время) → стоимость транспорта/топлива → перекусы (10%) → остановки (кафе) → активности в городе назначения
- Сервисы: `routeApi`, `transportApi`, `placesApi` — с **mock для любых городов** (без привязки к Москва–СПб)

---

# Travel Store: state и planTrip

```ts
// travel.store.ts (фрагмент)
const route = shallowRef<RouteInfo | null>(null)  // большой объект — shallowRef

async function planTrip() {
  const routeInfo = await getRoute(startCity.value, endCity.value)
  route.value = routeInfo

  if (transportType.value === 'public')
    transportCost.value = await getPublicTransportCost(...)
  else
    fuelCost.value = Math.round(liters * fuelPrice)

  snacksBudget.value = Math.round(budget.value * 0.1)
  stops.value = await getCafesAlongRoute(routeInfo, 3)
  const remaining = budget.value - totalCost.value
  if (remaining > 0)
    activities.value = await getActivitiesInCity(endCity.value, remaining)
  persistCache()  // PWA/offline
}
```

---

# Сервисный слой: маршрут для любых городов

- Mock: координаты и расстояние по **названиям городов** (хеш → координаты, формула Хаверсина → км)

```ts
// routeApi.ts (фрагмент)
function cityToCoord(city: string): { lat: number; lng: number } {
  const h = hashStr(city)
  return { lat: 44 + (h % 22), lng: 19 + (Math.floor(h / 100) % 100) }
}

function mockRoute(from: string, to: string): RouteInfo {
  const fromCoord = cityToCoord(from)
  const toCoord = cityToCoord(to)
  const distanceKm = Math.max(30, approxDistanceKm(...))
  const durationMinutes = Math.round((distanceKm / 70) * 60)
  return { distanceKm, durationMinutes, segments: [...], coordinates: [...] }
}
```

---

# UI: слоты и переиспользуемые карточки

- **AppCard** — слоты `title`, default, `actions`; компоненты только отображают данные

```vue
<!-- AppCard.vue -->
<template>
  <VCard class="app-card">
    <VCardTitle v-if="$slots.title || title">
      <slot name="title">{{ title }}</slot>
    </VCardTitle>
    <VCardText v-if="$slots.default">
      <slot />
    </VCardText>
    <VCardActions v-if="$slots.actions">
      <slot name="actions" />
    </VCardActions>
  </VCard>
</template>
```

---

# Provide / Inject и практики

- **Период фильтра**: один экземпляр `usePeriodFilter()` в view → `provide(PERIOD_FILTER_KEY, ...)` → дочерние компоненты через `inject`
- **Async-компоненты**: тяжёлые блоки через `defineAsyncComponent`, при необходимости хранение в `shallowRef`
- **Валидация**: Vuetify `VForm` + правила (required, положительное число)

---

# PWA и итоги

- **Кэш**: последний план путешествия в LocalStorage → в offline показывается сохранённый маршрут и активности
- **Сборка**: `npm run build` → статика + Service Worker (vite-plugin-pwa)
- **E2E**: Playwright, 10 тестов

**Итог**: чистое разделение store / services / composables / UI; модуль travel изолирован и не ломает основное приложение.

---

# Спасибо за внимание

**MoneyFlow** — расширяемая SPA-платформа с модулем планирования путешествий.

*Вопросы?*
