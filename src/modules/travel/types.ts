/**
 * Типы модуля «Путешествия».
 */

export type TransportType = 'public' | 'car'

export interface RoutePoint {
  lat: number
  lng: number
  name?: string
}

export interface RouteSegment {
  from: RoutePoint
  to: RoutePoint
  distanceKm: number
  durationMinutes?: number
}

export interface RouteInfo {
  distanceKm: number
  durationMinutes?: number
  segments: RouteSegment[]
  coordinates: [number, number][] // [lng, lat] for map
}

export interface Stop {
  id: string
  type: 'gas_station' | 'station' | 'cafe'
  name: string
  lat: number
  lng: number
  estimatedCost?: number
}

export interface Activity {
  id: string
  name: string
  type: 'museum' | 'restaurant' | 'attraction' | 'cafe' | 'other'
  estimatedCost: number
  rating?: number
  address?: string
}

export interface TravelPlan {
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
  remainingBudget: number
  isOverBudget: boolean
}
