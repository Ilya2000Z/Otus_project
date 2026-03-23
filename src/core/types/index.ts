/**
 * Типизированные модели данных MoneyFlow.
 * Все сущности имеют строгие типы для type-safety и автодополнения.
 */

export type TransactionType = 'income' | 'expense'

export interface Category {
  id: string
  name: string
  type: TransactionType
  icon: string
  color: string
}

export interface Transaction {
  id: string
  amount: number
  type: TransactionType
  categoryId: string
  description: string
  date: string // ISO date string
  createdAt: string
  updatedAt: string
}

export interface BudgetItem {
  id: string
  categoryId: string
  amount: number
  period: BudgetPeriod
  startDate: string
  endDate: string
  createdAt: string
}

export type BudgetPeriod = 'week' | 'month' | 'year'

export interface DateRange {
  start: string
  end: string
}

export interface AppSettings {
  darkMode: boolean
  currency: string
  locale: string
  /** Расход топлива (л/100 км) для расчёта поездки на авто */
  fuelConsumption?: number
  /** Цена литра топлива (руб) */
  fuelPricePerLiter?: number
}

export interface DashboardStats {
  totalIncome: number
  totalExpense: number
  balance: number
  transactionCount: number
}

export type FormMode = 'create' | 'edit'
