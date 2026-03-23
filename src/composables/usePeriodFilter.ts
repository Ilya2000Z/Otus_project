/**
 * Переиспользуемая логика фильтрации по периоду (месяц по умолчанию).
 */
import { ref, computed, type InjectionKey } from 'vue'
import { getCurrentMonthRange, getStartOfMonth, getEndOfMonth, addMonths } from '@/core/utils/date'

function usePeriodFilterImpl() {
  const current = ref<{ start: string; end: string }>(getCurrentMonthRange())

  const periodLabel = computed(() => {
    const d = new Date(current.value.start)
    return d.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })
  })

  function setMonth(year: number, month: number) {
    const d = new Date(year, month - 1, 1)
    current.value = {
      start: getStartOfMonth(d),
      end: getEndOfMonth(d),
    }
  }

  function prevMonth() {
    const d = new Date(current.value.start)
    const prev = addMonths(d, -1)
    current.value = {
      start: getStartOfMonth(prev),
      end: getEndOfMonth(prev),
    }
  }

  function nextMonth() {
    const d = new Date(current.value.start)
    const next = addMonths(d, 1)
    current.value = {
      start: getStartOfMonth(next),
      end: getEndOfMonth(next),
    }
  }

  function setCurrentMonth() {
    current.value = getCurrentMonthRange()
  }

  return {
    period: current,
    periodLabel,
    setMonth,
    prevMonth,
    nextMonth,
    setCurrentMonth,
  }
}

export type PeriodFilterApi = ReturnType<typeof usePeriodFilterImpl>
export const PERIOD_FILTER_KEY: InjectionKey<PeriodFilterApi> = Symbol('periodFilter')

export function usePeriodFilter(): PeriodFilterApi {
  return usePeriodFilterImpl()
}
