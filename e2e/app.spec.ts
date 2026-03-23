import { test, expect } from '@playwright/test'

test.describe('MoneyFlow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('domcontentloaded')
    await page.waitForSelector('text=MoneyFlow', { timeout: 15000 })
  })

  test('главная: дашборд загружается, есть заголовок и навигация', async ({ page }) => {
    await expect(page.locator('main').getByRole('heading', { name: 'Дашборд' })).toBeVisible({ timeout: 10000 })
    await expect(page.getByRole('link', { name: /moneyflow/i }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: /транзакции/i }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: /бюджет/i }).first()).toBeVisible()
  })

  test('дашборд: отображаются блоки доход/расход/баланс', async ({ page }) => {
    await page.waitForSelector('[data-testid="dashboard-stats"]', { timeout: 15000 })
    await expect(page.getByText('Доходы').first()).toBeVisible()
    await expect(page.getByText('Расходы').first()).toBeVisible()
    await expect(page.getByText('Баланс').first()).toBeVisible()
  })

  test('навигация: переход в Транзакции', async ({ page }) => {
    await page.getByRole('link', { name: /транзакции/i }).first().click()
    await expect(page).toHaveURL(/\/transactions$/)
    await expect(page.locator('main').getByRole('heading', { name: 'Транзакции' })).toBeVisible({ timeout: 5000 })
  })

  test('навигация: переход в Бюджет', async ({ page }) => {
    await page.getByRole('link', { name: /бюджет/i }).first().click()
    await expect(page).toHaveURL(/\/budget/, { timeout: 5000 })
    await expect(page.locator('main').getByRole('heading', { name: 'Планирование бюджета' })).toBeVisible({ timeout: 10000 })
  })

  test('транзакция: создание новой операции', async ({ page }) => {
    await page.goto('/transactions')
    await expect(page).toHaveURL(/\/transactions$/)
    await page.getByRole('link', { name: /добавить/i }).first().click()
    await expect(page).toHaveURL(/\/transactions\/create/)

    await page.getByTestId('select-type').click()
    await page.getByRole('option', { name: /доход/i }).click()
    await page.getByTestId('select-category').click()
    await page.getByRole('option', { name: /зарплата/i }).click()
    await page.locator('[data-testid="input-amount"] input').fill('5000')
    await page.getByTestId('btn-submit').click()

    await expect(page).toHaveURL(/\/transactions\/[^/]+$/)
    await expect(page.getByText(/5\s*000/)).toBeVisible({ timeout: 5000 })
  })

  test('транзакция: детальная страница и редактирование', async ({ page }) => {
    await page.goto('/transactions')
    await expect(page).toHaveURL(/\/transactions$/)
    await page.getByRole('link', { name: /добавить/i }).first().click()
    await page.getByTestId('select-type').click()
    await page.getByRole('option', { name: /расход/i }).click()
    await page.getByTestId('select-category').click()
    await page.getByRole('option', { name: /еда/i }).click()
    await page.locator('[data-testid="input-amount"] input').fill('300')
    await page.getByTestId('btn-submit').click()

    await expect(page).toHaveURL(/\/transactions\/[^/]+$/)
    await page.getByRole('link', { name: /редактировать/i }).click()
    await expect(page).toHaveURL(/\/transactions\/[^/]+\/edit/)
    await page.locator('[data-testid="input-amount"] input').fill('350')
    await page.getByTestId('btn-submit').click()
    await expect(page).toHaveURL(/\/transactions\/[^/]+$/)
    await expect(page.getByText('350')).toBeVisible({ timeout: 5000 })
  })

  test('бюджет: форма добавления лимита', async ({ page }) => {
    await page.goto('/budget')
    await expect(page).toHaveURL(/\/budget/)
    await page.getByTestId('budget-select-category').click()
    await page.getByRole('option', { name: /еда/i }).first().click()
    await page.locator('[data-testid="budget-input-amount"] input').fill('10000')
    await page.getByTestId('budget-btn-add').click()

    await expect(page.locator('main').getByText('Еда').first()).toBeVisible({ timeout: 5000 })
    await expect(page.locator('main').getByText(/10\s*000|10000/)).toBeVisible()
  })

  test('переключение темы (иконка в хедере)', async ({ page }) => {
    const themeBtn = page.getByRole('button').filter({ has: page.locator('.mdi-weather-sunny, .mdi-weather-night') })
    await expect(themeBtn).toBeVisible()
    await themeBtn.click()
    await themeBtn.click()
  })

  test('фильтр периода: кнопки предыдущий/следующий месяц', async ({ page }) => {
    await page.goto('/transactions')
    const prev = page.getByRole('button').filter({ has: page.locator('.mdi-chevron-left') })
    const next = page.getByRole('button').filter({ has: page.locator('.mdi-chevron-right') })
    await expect(prev).toBeVisible()
    await expect(next).toBeVisible()
    await next.click()
    await prev.click()
  })

  test('404: несуществующий маршрут', async ({ page }) => {
    await page.goto('/nonexistent-page')
    await expect(page.getByText('404')).toBeVisible()
    await page.getByRole('link', { name: /на главную/i }).click()
    await expect(page).toHaveURL('/')
  })
})
