/**
 * Обёртка над API мест и активностей.
 */
import { getCafesAlongRoute, getActivitiesInCity } from '../services/placesApi'

export function useActivitiesService() {
  return {
    getCafesAlongRoute,
    getActivitiesInCity,
  }
}
