/**
 * Vue plugin для форматирования валюты.
 * Регистрирует глобальные методы $formatCurrency и $formatCurrencyCompact,
 * а также фильтр currency (через app.config.globalProperties).
 */
import type { App, Plugin } from 'vue'

export interface CurrencyOptions {
  currency?: string
  locale?: string
  compact?: boolean
}

const defaultOptions: Required<CurrencyOptions> = {
  currency: 'RUB',
  locale: 'ru-RU',
  compact: false,
}

function formatCurrency(
  value: number,
  options: CurrencyOptions = {}
): string {
  const opts = { ...defaultOptions, ...options }
  if (opts.compact) {
    if (Math.abs(value) >= 1_000_000) {
      return new Intl.NumberFormat(opts.locale, {
        style: 'currency',
        currency: opts.currency,
        notation: 'compact',
        maximumFractionDigits: 1,
      }).format(value)
    }
    return new Intl.NumberFormat(opts.locale, {
      style: 'currency',
      currency: opts.currency,
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    }).format(value)
  }
  return new Intl.NumberFormat(opts.locale, {
    style: 'currency',
    currency: opts.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export const CurrencyPlugin: Plugin = {
  install(app: App, options: CurrencyOptions = {}) {
    const opts = { ...defaultOptions, ...options }
    app.config.globalProperties.$formatCurrency = (
      value: number,
      override?: CurrencyOptions
    ) => formatCurrency(value, { ...opts, ...override })
    app.config.globalProperties.$formatCurrencyCompact = (
      value: number,
      override?: CurrencyOptions
    ) => formatCurrency(value, { ...opts, compact: true, ...override })
  },
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $formatCurrency: (value: number, options?: CurrencyOptions) => string
    $formatCurrencyCompact: (value: number, options?: CurrencyOptions) => string
  }
}
