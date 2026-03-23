/**
 * Store модуля «Путешествия»: ввод маршрута, бюджет, расчёты, план.
 * Данные кэшируются в LocalStorage для PWA/offline.
 */
import { defineStore } from 'pinia'
import { ref, computed, shallowRef } from 'vue'
import type { TransportType, RouteInfo, Stop, Activity } from '../types'
import { STORAGE_KEYS } from '@/core/constants/storage'
import { readFromStorage, writeToStorage } from '@/core/utils/persist'
import { useSettingsStore } from '@/store'
import { getRoute } from '../services/routeApi'
import { getPublicTransportCost } from '../services/transportApi'
import { getCafesAlongRoute, getActivitiesInCity } from '../services/placesApi'

const SNACKS_BUDGET_PERCENT = 0.1
const DEFAULT_FUEL_L_PER_100_KM = 8
const DEFAULT_FUEL_PRICE = 55

interface TravelCache {
  startCity: string
  endCity: string
  budget: number
  transportType: TransportType
  route: RouteInfo | null
  transportCost: number
  fuelCost: number
  snacksBudget: number
  stops: Stop[]
  activities: Activity[]
  totalCost: number
}

const loadCache = (): Partial<TravelCache> =>
  readFromStorage<Partial<TravelCache>>(STORAGE_KEYS.TRAVEL_CACHE, {})

export const useTravelStore = defineStore('travel', () => {
  const settingsStore = useSettingsStore()

  const startCity = ref('')
  const endCity = ref('')
  const budget = ref(0)
  const transportType = ref<TransportType>('public')
  const route = shallowRef<RouteInfo | null>(null)
  const transportCost = ref(0)
  const fuelCost = ref(0)
  const snacksBudget = ref(0)
  const stops = ref<Stop[]>([])
  const activities = ref<Activity[]>([])
  const totalCost = ref(0)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const remainingBudget = computed(() => Math.max(0, budget.value - totalCost.value))
  const isOverBudget = computed(() => totalCost.value > budget.value)
  const totalPlannedCost = computed(
    () => transportCost.value + fuelCost.value + snacksBudget.value
  )

  function setInputs(params: {
    startCity?: string
    endCity?: string
    budget?: number
    transportType?: TransportType
  }) {
    if (params.startCity !== undefined) startCity.value = params.startCity
    if (params.endCity !== undefined) endCity.value = params.endCity
    if (params.budget !== undefined) budget.value = params.budget
    if (params.transportType !== undefined) transportType.value = params.transportType
  }

  function applyCache() {
    const cached = loadCache()
    if (cached.startCity) startCity.value = cached.startCity
    if (cached.endCity) endCity.value = cached.endCity
    if (cached.budget != null) budget.value = cached.budget
    if (cached.transportType) transportType.value = cached.transportType
    if (cached.route) route.value = cached.route
    if (cached.transportCost != null) transportCost.value = cached.transportCost
    if (cached.fuelCost != null) fuelCost.value = cached.fuelCost
    if (cached.snacksBudget != null) snacksBudget.value = cached.snacksBudget
    if (cached.stops?.length) stops.value = cached.stops
    if (cached.activities?.length) activities.value = cached.activities
    if (cached.totalCost != null) totalCost.value = cached.totalCost
  }

  function persistCache() {
    writeToStorage(STORAGE_KEYS.TRAVEL_CACHE, {
      startCity: startCity.value,
      endCity: endCity.value,
      budget: budget.value,
      transportType: transportType.value,
      route: route.value,
      transportCost: transportCost.value,
      fuelCost: fuelCost.value,
      snacksBudget: snacksBudget.value,
      stops: stops.value,
      activities: activities.value,
      totalCost: totalCost.value,
    })
  }

  async function planTrip() {
    if (!startCity.value.trim() || !endCity.value.trim() || budget.value <= 0) {
      error.value = 'Заполните город отправления, город прибытия и бюджет'
      return
    }
    loading.value = true
    error.value = null
    transportCost.value = 0
    fuelCost.value = 0
    snacksBudget.value = 0
    stops.value = []
    activities.value = []
    totalCost.value = 0
    route.value = null

    try {
      const routeInfo = await getRoute(startCity.value.trim(), endCity.value.trim())
      route.value = routeInfo

      const fuelL100 = settingsStore.settings.fuelConsumption ?? DEFAULT_FUEL_L_PER_100_KM
      const fuelPrice = settingsStore.settings.fuelPricePerLiter ?? DEFAULT_FUEL_PRICE

      if (transportType.value === 'public') {
        transportCost.value = await getPublicTransportCost(
          startCity.value,
          endCity.value,
          routeInfo.distanceKm
        )
      } else {
        const liters = (routeInfo.distanceKm / 100) * fuelL100
        fuelCost.value = Math.round(liters * fuelPrice)
      }

      snacksBudget.value = Math.round(budget.value * SNACKS_BUDGET_PERCENT)
      const cafes = await getCafesAlongRoute(routeInfo, 3)
      stops.value = cafes

      let planned = transportCost.value + fuelCost.value + snacksBudget.value
      const snacksSpent = cafes.reduce((s, c) => s + (c.estimatedCost ?? 0), 0)
      planned += snacksSpent
      totalCost.value = planned

      const remaining = budget.value - totalCost.value
      if (remaining > 0) {
        const acts = await getActivitiesInCity(endCity.value.trim(), remaining)
        activities.value = acts
        const actsCost = acts.reduce((s, a) => s + a.estimatedCost, 0)
        totalCost.value = planned + actsCost
      }

      persistCache()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Ошибка планирования'
    } finally {
      loading.value = false
    }
  }

  function reset() {
    startCity.value = ''
    endCity.value = ''
    budget.value = 0
    transportType.value = 'public'
    route.value = null
    transportCost.value = 0
    fuelCost.value = 0
    snacksBudget.value = 0
    stops.value = []
    activities.value = []
    totalCost.value = 0
    error.value = null
  }

  return {
    startCity,
    endCity,
    budget,
    transportType,
    route,
    transportCost,
    fuelCost,
    snacksBudget,
    stops,
    activities,
    totalCost,
    loading,
    error,
    remainingBudget,
    isOverBudget,
    totalPlannedCost,
    setInputs,
    applyCache,
    planTrip,
    reset,
  }
})
