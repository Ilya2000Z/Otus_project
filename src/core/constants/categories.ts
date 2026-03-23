import type { Category } from '@/core/types'

/**
 * Предустановленные категории доходов и расходов.
 * Расширяются пользовательскими через store (при необходимости).
 */
export const DEFAULT_INCOME_CATEGORIES: Category[] = [
  { id: 'inc-salary', name: 'Зарплата', type: 'income', icon: 'mdi-briefcase', color: '#22c55e' },
  { id: 'inc-freelance', name: 'Фриланс', type: 'income', icon: 'mdi-laptop', color: '#3b82f6' },
  { id: 'inc-investment', name: 'Инвестиции', type: 'income', icon: 'mdi-chart-line', color: '#8b5cf6' },
  { id: 'inc-other', name: 'Прочее', type: 'income', icon: 'mdi-cash-plus', color: '#64748b' },
]

export const DEFAULT_EXPENSE_CATEGORIES: Category[] = [
  { id: 'exp-food', name: 'Еда', type: 'expense', icon: 'mdi-food', color: '#f59e0b' },
  { id: 'exp-transport', name: 'Транспорт', type: 'expense', icon: 'mdi-car', color: '#06b6d4' },
  { id: 'exp-home', name: 'Жильё', type: 'expense', icon: 'mdi-home', color: '#ef4444' },
  { id: 'exp-health', name: 'Здоровье', type: 'expense', icon: 'mdi-heart-pulse', color: '#ec4899' },
  { id: 'exp-entertainment', name: 'Развлечения', type: 'expense', icon: 'mdi-gamepad-variant', color: '#a855f7' },
  { id: 'exp-other', name: 'Прочее', type: 'expense', icon: 'mdi-cash-minus', color: '#64748b' },
]

export const ALL_DEFAULT_CATEGORIES: Category[] = [
  ...DEFAULT_INCOME_CATEGORIES,
  ...DEFAULT_EXPENSE_CATEGORIES,
]
