/**
 * Композиционная функция для форматирования валюты в setup(),
 * без зависимости от getCurrentInstance() и globalProperties.
 */
import { getCurrentInstance } from 'vue'
import type { CurrencyOptions } from '@/core/plugins/currency.plugin'

export function useCurrency() {
  const instance = getCurrentInstance()
  const format = (value: number, options?: CurrencyOptions) =>
    (instance?.appContext.config.globalProperties.$formatCurrency as (v: number, o?: CurrencyOptions) => string)?.(value, options) ?? `${value} ₽`
  const formatCompact = (value: number, options?: CurrencyOptions) =>
    (instance?.appContext.config.globalProperties.$formatCurrencyCompact as (v: number, o?: CurrencyOptions) => string)?.(value, options) ?? `${value} ₽`
  return { formatCurrency: format, formatCurrencyCompact: formatCompact }
}
