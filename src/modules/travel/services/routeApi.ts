/**
 * Сервис маршрутов: расстояние, координаты.
 * Внешний API (OpenRouteService/Mapbox) с mock fallback при CORS или ошибке.
 * Mock: расстояние и координаты считаются по названиям городов (детерминированно).
 */
import type { RouteInfo, RouteSegment } from '../types'

function hashStr(s: string): number {
  const str = s.trim().toLowerCase() || 'city'
  let h = 0
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

/** Псевдо-координаты города по названию (диапазон примерно РФ/Европа). */
function cityToCoord(city: string): { lat: number; lng: number } {
  const h = hashStr(city)
  const lat = 44 + (h % 22) // 44–66
  const lng = 19 + (Math.floor(h / 100) % 100) // 19–119
  return { lat, lng }
}

/** Расстояние между двумя точками (приближённо, формула Хаверсина упрощённо). */
function approxDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lng2 - lng1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return Math.round(R * c)
}

function mockRoute(from: string, to: string): RouteInfo {
  const fromCoord = cityToCoord(from)
  const toCoord = cityToCoord(to)
  const distanceKm = Math.max(30, approxDistanceKm(
    fromCoord.lat,
    fromCoord.lng,
    toCoord.lat,
    toCoord.lng
  ))
  const durationMinutes = Math.round((distanceKm / 70) * 60) // ~70 км/ч в среднем

  return {
    distanceKm,
    durationMinutes,
    segments: [
      {
        from: { ...fromCoord, name: from },
        to: { ...toCoord, name: to },
        distanceKm,
        durationMinutes,
      },
    ],
    coordinates: [
      [fromCoord.lng, fromCoord.lat],
      [toCoord.lng, toCoord.lat],
    ],
  }
}

export async function getRoute(
  startCity: string,
  endCity: string
): Promise<RouteInfo> {
  const apiUrl = import.meta.env.VITE_ROUTE_API_URL
  if (!apiUrl) {
    return mockRoute(startCity, endCity)
  }
  try {
    const res = await fetch(
      `${apiUrl}?from=${encodeURIComponent(startCity)}&to=${encodeURIComponent(endCity)}`
    )
    if (!res.ok) throw new Error('Route API error')
    const data = await res.json()
    const fallback = mockRoute(startCity, endCity)
    return {
      distanceKm: data.distance_km ?? fallback.distanceKm,
      durationMinutes: data.duration_minutes ?? fallback.durationMinutes,
      segments: (data.segments ?? []).length
        ? (data.segments as RouteSegment[]).map((s) => ({
            from: s.from,
            to: s.to,
            distanceKm: s.distanceKm ?? fallback.distanceKm,
            durationMinutes: s.durationMinutes,
          }))
        : fallback.segments,
      coordinates:
        (data.coordinates as [number, number][])?.length ? data.coordinates : fallback.coordinates,
    }
  } catch {
    return mockRoute(startCity, endCity)
  }
}
