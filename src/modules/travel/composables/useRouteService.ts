/**
 * Обёртка над API маршрутов для использования в компонентах.
 */
import { getRoute } from '../services/routeApi'

export function useRouteService() {
  return {
    getRoute,
  }
}
