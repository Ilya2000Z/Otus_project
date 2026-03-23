/**
 * Store транзакций: CRUD, фильтрация по периоду.
 * Данные только в LocalStorage. Производные — через getters/функции.
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Transaction } from '@/core/types'
import { STORAGE_KEYS } from '@/core/constants/storage'
import { readFromStorage, writeToStorage } from '@/core/utils/persist'
import { generateId } from '@/core/utils/id'
import { isDateInRange } from '@/core/utils/date'

const loadTransactions = (): Transaction[] =>
  readFromStorage<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, [])

export const useTransactionsStore = defineStore('transactions', () => {
  const items = ref<Transaction[]>(loadTransactions())

  function persist() {
    writeToStorage(STORAGE_KEYS.TRANSACTIONS, items.value)
  }

  const allTransactions = computed(() => items.value)

  function getById(id: string): Transaction | undefined {
    return items.value.find((t) => t.id === id)
  }

  function getFilteredByDateRange(start: string, end: string): Transaction[] {
    return items.value.filter((t) => isDateInRange(t.date, start, end))
  }

  function add(transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Transaction {
    const now = new Date().toISOString()
    const newItem: Transaction = {
      ...transaction,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    }
    items.value = [...items.value, newItem]
    persist()
    return newItem
  }

  function update(id: string, payload: Partial<Omit<Transaction, 'id' | 'createdAt'>>): Transaction | null {
    const index = items.value.findIndex((t) => t.id === id)
    if (index === -1) return null
    const updated: Transaction = {
      ...items.value[index],
      ...payload,
      updatedAt: new Date().toISOString(),
    }
    items.value = items.value.slice()
    items.value[index] = updated
    persist()
    return updated
  }

  function remove(id: string): boolean {
    const index = items.value.findIndex((t) => t.id === id)
    if (index === -1) return false
    items.value = items.value.filter((t) => t.id !== id)
    persist()
    return true
  }

  function getStatsByRange(start: string, end: string) {
    const filtered = getFilteredByDateRange(start, end)
    const totalIncome = filtered
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
    const totalExpense = filtered
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      transactionCount: filtered.length,
    }
  }

  return {
    items: allTransactions,
    getById,
    getFilteredByDateRange,
    getStatsByRange,
    add,
    update,
    remove,
    persist,
  }
})
