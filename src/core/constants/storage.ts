/**
 * Ключи LocalStorage для персистентности данных.
 * Централизованы для избежания опечаток и упрощения миграций.
 */
export const STORAGE_KEYS = {
  TRANSACTIONS: 'moneyflow_transactions',
  BUDGETS: 'moneyflow_budgets',
  SETTINGS: 'moneyflow_settings',
  CATEGORIES: 'moneyflow_categories',
  TRAVEL_CACHE: 'moneyflow_travel_cache',
} as const
