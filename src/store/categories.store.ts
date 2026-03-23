/**
 * Store категорий. По умолчанию — предустановленные; при необходимости можно расширять.
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Category, TransactionType } from '@/core/types'
import { ALL_DEFAULT_CATEGORIES } from '@/core/constants/categories'
import { STORAGE_KEYS } from '@/core/constants/storage'
import { readFromStorage, writeToStorage } from '@/core/utils/persist'

const loadCategories = (): Category[] => {
  const stored = readFromStorage<Category[] | null>(STORAGE_KEYS.CATEGORIES, null)
  return stored ?? ALL_DEFAULT_CATEGORIES
}

export const useCategoriesStore = defineStore('categories', () => {
  const items = loadCategories()
  const _items = ref(items)

  function persist() {
    writeToStorage(STORAGE_KEYS.CATEGORIES, _items.value)
  }

  const all = computed(() => _items.value)

  function getById(id: string): Category | undefined {
    return _items.value.find((c) => c.id === id)
  }

  function getByType(type: TransactionType): Category[] {
    return _items.value.filter((c) => c.type === type)
  }

  return {
    items: all,
    getById,
    getByType,
    persist,
  }
})
