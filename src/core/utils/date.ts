/**
 * Утилиты для работы с датами и периодами.
 * Все даты в приложении хранятся в ISO формате (YYYY-MM-DD где применимо).
 */

export function formatDisplayDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function getStartOfMonth(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  return `${y}-${m}-01`
}

export function getEndOfMonth(date: Date): string {
  const next = new Date(date.getFullYear(), date.getMonth() + 1, 0)
  const y = next.getFullYear()
  const m = String(next.getMonth() + 1).padStart(2, '0')
  const d = String(next.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getStartOfWeek(date: Date): string {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1)
  d.setDate(diff)
  return d.toISOString().slice(0, 10)
}

export function getEndOfWeek(date: Date): string {
  const start = new Date(getStartOfWeek(date))
  start.setDate(start.getDate() + 6)
  return start.toISOString().slice(0, 10)
}

export function getCurrentMonthRange(): { start: string; end: string } {
  const now = new Date()
  return {
    start: getStartOfMonth(now),
    end: getEndOfMonth(now),
  }
}

export function addMonths(date: Date, months: number): Date {
  const result = new Date(date)
  result.setMonth(result.getMonth() + months)
  return result
}

export function isDateInRange(dateStr: string, start: string, end: string): boolean {
  return dateStr >= start && dateStr <= end
}
