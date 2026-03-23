/**
 * Генерация уникальных ID для сущностей.
 * Достаточно для локального хранилища без коллизий в рамках сессии.
 */
export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}
