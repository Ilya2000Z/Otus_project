/**
 * Сервис транспорта: стоимость билетов (общественный транспорт).
 * Mock fallback при отсутствии внешнего API.
 */

const MOCK_COST_PER_KM = 2.5 // руб/км условно

export async function getPublicTransportCost(
  _from: string,
  _to: string,
  distanceKm: number
): Promise<number> {
  const apiUrl = import.meta.env.VITE_TRANSPORT_API_URL
  if (!apiUrl) {
    return Math.round(distanceKm * MOCK_COST_PER_KM)
  }
  try {
    const res = await fetch(
      `${apiUrl}?from=${encodeURIComponent(_from)}&to=${encodeURIComponent(_to)}&km=${distanceKm}`
    )
    if (!res.ok) throw new Error('Transport API error')
    const data = await res.json()
    return Number(data.cost) || Math.round(distanceKm * MOCK_COST_PER_KM)
  } catch {
    return Math.round(distanceKm * MOCK_COST_PER_KM)
  }
}
