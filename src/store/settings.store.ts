/**
 * Настройки приложения: тема, валюта, локаль.
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { AppSettings } from '@/core/types'
import { STORAGE_KEYS } from '@/core/constants/storage'
import { readFromStorage, writeToStorage } from '@/core/utils/persist'

const defaultSettings: AppSettings = {
  darkMode: false,
  currency: 'RUB',
  locale: 'ru-RU',
}

const loadSettings = (): AppSettings => ({
  ...defaultSettings,
  ...readFromStorage<Partial<AppSettings>>(STORAGE_KEYS.SETTINGS, {}),
})

export const useSettingsStore = defineStore('settings', () => {
  const settings = ref<AppSettings>(loadSettings())

  function persist() {
    writeToStorage(STORAGE_KEYS.SETTINGS, settings.value)
  }

  function setDarkMode(value: boolean) {
    settings.value = { ...settings.value, darkMode: value }
    persist()
  }

  function setCurrency(value: string) {
    settings.value = { ...settings.value, currency: value }
    persist()
  }

  function setLocale(value: string) {
    settings.value = { ...settings.value, locale: value }
    persist()
  }

  function setFuelConsumption(value: number | undefined) {
    settings.value = { ...settings.value, fuelConsumption: value }
    persist()
  }

  function setFuelPricePerLiter(value: number | undefined) {
    settings.value = { ...settings.value, fuelPricePerLiter: value }
    persist()
  }

  return {
    settings,
    setDarkMode,
    setCurrency,
    setLocale,
    setFuelConsumption,
    setFuelPricePerLiter,
    persist,
  }
})
