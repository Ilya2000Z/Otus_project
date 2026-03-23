/**
 * Store бюджета по категориям. Лимиты на период, расчёт перерасхода.
 * Данные только в LocalStorage.
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { BudgetItem } from '@/core/types'
import { STORAGE_KEYS } from '@/core/constants/storage'
import { readFromStorage, writeToStorage } from '@/core/utils/persist'
import { generateId } from '@/core/utils/id'
import { useTransactionsStore } from './transactions.store'
import { useCategoriesStore } from './categories.store'
import { getCurrentMonthRange, isDateInRange } from '@/core/utils/date'

const loadBudgets = (): BudgetItem[] =>
  readFromStorage<BudgetItem[]>(STORAGE_KEYS.BUDGETS, [])

export const useBudgetStore = defineStore('budget', () => {
  const items = ref<BudgetItem[]>(loadBudgets())
  const transactionsStore = useTransactionsStore()
  const categoriesStore = useCategoriesStore()

  function persist() {
    writeToStorage(STORAGE_KEYS.BUDGETS, items.value)
  }

  const allBudgets = computed(() => items.value)

  function getByCategoryAndPeriod(
    categoryId: string,
    start: string,
    end: string
  ): BudgetItem | undefined {
    return items.value.find(
      (b) =>
        b.categoryId === categoryId &&
        isDateInRange(b.startDate, start, end)
    )
  }

  function getBudgetsForRange(start: string, end: string): BudgetItem[] {
    return items.value.filter(
      (b) => b.startDate <= end && b.endDate >= start
    )
  }

  function getSpentByCategory(categoryId: string, start: string, end: string): number {
    const txs = transactionsStore.getFilteredByDateRange(start, end)
    return txs
      .filter((t) => t.categoryId === categoryId && t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  }

  const currentMonthBudgetsWithSpent = computed(() => {
    const { start, end } = getCurrentMonthRange()
    const budgets = getBudgetsForRange(start, end)
    return budgets.map((b) => {
      const spent = getSpentByCategory(b.categoryId, start, end)
      const category = categoriesStore.getById(b.categoryId)
      return {
        ...b,
        spent,
        overrun: Math.max(0, spent - b.amount),
        categoryName: category?.name ?? '—',
      }
    })
  })

  function add(budget: Omit<BudgetItem, 'id' | 'createdAt'>): BudgetItem {
    const newItem: BudgetItem = {
      ...budget,
      id: generateId(),
      createdAt: new Date().toISOString(),
    }
    items.value = [...items.value, newItem]
    persist()
    return newItem
  }

  function update(id: string, payload: Partial<Omit<BudgetItem, 'id' | 'createdAt'>>): BudgetItem | null {
    const index = items.value.findIndex((b) => b.id === id)
    if (index === -1) return null
    items.value = items.value.slice()
    items.value[index] = { ...items.value[index], ...payload }
    persist()
    return items.value[index]
  }

  function remove(id: string): boolean {
    const before = items.value.length
    items.value = items.value.filter((b) => b.id !== id)
    if (items.value.length < before) {
      persist()
      return true
    }
    return false
  }

  return {
    items: allBudgets,
    getByCategoryAndPeriod,
    getBudgetsForRange,
    getSpentByCategory,
    currentMonthBudgetsWithSpent,
    add,
    update,
    remove,
    persist,
  }
})
