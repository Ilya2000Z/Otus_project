/**
 * Расчёт топлива, перекусов и итоговой суммы поездки.
 */
import { computed } from 'vue'
import type { TransportType } from '../types'

const SNACKS_PERCENT = 0.1

export function useTravelCalculator(
  distanceKm: () => number,
  budget: () => number,
  transportType: () => TransportType,
  fuelConsumption: () => number,
  fuelPricePerLiter: () => number
) {
  const fuelCost = computed(() => {
    if (transportType() !== 'car' || distanceKm() <= 0) return 0
    const liters = (distanceKm() / 100) * fuelConsumption()
    return Math.round(liters * fuelPricePerLiter())
  })

  const snacksBudget = computed(() =>
    Math.round(budget() * SNACKS_PERCENT)
  )

  const totalTransportAndSnacks = computed(() => fuelCost.value + snacksBudget.value)

  return {
    fuelCost,
    snacksBudget,
    totalTransportAndSnacks,
    snacksPercent: SNACKS_PERCENT,
  }
}
