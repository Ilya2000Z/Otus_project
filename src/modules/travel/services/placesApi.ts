/**
 * Сервис мест: кафе вдоль маршрута, активности в городе назначения.
 * Mock: названия и цены зависят от маршрута и города (детерминированно).
 */
import type { Stop, Activity, RouteInfo } from '../types'

function hashStr(s: string): number {
  const str = s.trim().toLowerCase() || 'x'
  let h = 0
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

function mockCafesForRoute(route: RouteInfo, maxStops: number): Stop[] {
  const seed = hashStr(String(route.distanceKm) + (route.coordinates?.[0]?.join(',') ?? ''))
  const names = ['Кофейня у трассы', 'Перекус на полпути', 'Кафе на маршруте', 'Остановка для перекуса']
  const count = Math.min(maxStops, 2 + (seed % 2))
  const stops: Stop[] = []
  for (let i = 0; i < count; i++) {
    const lat = route.segments[0]?.from.lat ?? 55
    const lng = route.segments[0]?.from.lng ?? 37
    stops.push({
      id: `c-${seed}-${i}`,
      type: 'cafe',
      name: names[(seed + i) % names.length],
      lat: lat + (i + 1) * 0.5,
      lng: lng + (i + 1) * 0.3,
      estimatedCost: 200 + ((seed + i * 100) % 400),
    })
  }
  return stops
}

const ACTIVITY_TEMPLATES: { type: Activity['type']; namePrefix: string; costBase: number }[] = [
  { type: 'museum', namePrefix: 'Музей', costBase: 400 },
  { type: 'restaurant', namePrefix: 'Ресторан', costBase: 1500 },
  { type: 'attraction', namePrefix: 'Достопримечательность', costBase: 350 },
  { type: 'cafe', namePrefix: 'Кафе', costBase: 500 },
]

function mockActivitiesForCity(city: string, budgetRemaining: number): Activity[] {
  const cityNorm = city.trim() || 'Город'
  const seed = hashStr(cityNorm)
  return ACTIVITY_TEMPLATES.map((t, i) => {
    const cost = Math.min(
      budgetRemaining,
      t.costBase + ((seed + i * 111) % 800)
    )
    return {
      id: `a-${seed}-${i}`,
      name: `${t.namePrefix} (${cityNorm})`,
      type: t.type,
      estimatedCost: cost,
      rating: 3.8 + ((seed + i) % 12) / 10,
    }
  }).filter((a) => a.estimatedCost <= budgetRemaining && a.estimatedCost > 0)
}

export async function getCafesAlongRoute(
  route: RouteInfo | null,
  maxStops: number = 3
): Promise<Stop[]> {
  const apiUrl = import.meta.env.VITE_PLACES_API_URL
  if (!apiUrl) {
    return route ? mockCafesForRoute(route, maxStops) : []
  }
  try {
    const res = await fetch(apiUrl + '?type=cafe&limit=' + maxStops)
    if (!res.ok) throw new Error('Places API error')
    const data = await res.json()
    const list = (data.stops as Stop[]) ?? []
    return list.length ? list : (route ? mockCafesForRoute(route, maxStops) : [])
  } catch {
    return route ? mockCafesForRoute(route, maxStops) : []
  }
}

export async function getActivitiesInCity(
  city: string,
  budgetRemaining: number
): Promise<Activity[]> {
  const apiUrl = import.meta.env.VITE_PLACES_API_URL
  if (!apiUrl) {
    return mockActivitiesForCity(city, budgetRemaining)
  }
  try {
    const res = await fetch(
      `${apiUrl}?city=${encodeURIComponent(city)}&budget=${budgetRemaining}`
    )
    if (!res.ok) throw new Error('Places API error')
    const data = await res.json()
    const list = (data.activities as Activity[]) ?? []
    return list.length
      ? list.filter((a) => a.estimatedCost <= budgetRemaining)
      : mockActivitiesForCity(city, budgetRemaining)
  } catch {
    return mockActivitiesForCity(city, budgetRemaining)
  }
}
