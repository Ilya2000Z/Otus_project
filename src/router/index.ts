import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/ui/layout/AppLayout.vue'),
    children: [
      {
        path: '',
        name: 'dashboard',
        component: () => import('@/modules/dashboard/DashboardView.vue'),
        meta: { title: 'Дашборд' },
      },
      {
        path: 'transactions',
        name: 'transactions',
        component: () => import('@/modules/transactions/TransactionsView.vue'),
        meta: { title: 'Транзакции' },
      },
      {
        path: 'transactions/create',
        name: 'transaction-create',
        component: () => import('@/modules/transactions/TransactionFormView.vue'),
        meta: { title: 'Новая операция' },
      },
      {
        path: 'transactions/:id',
        name: 'transaction-detail',
        component: () => import('@/modules/transactions/TransactionDetailView.vue'),
        meta: { title: 'Операция' },
        props: true,
      },
      {
        path: 'transactions/:id/edit',
        name: 'transaction-edit',
        component: () => import('@/modules/transactions/TransactionFormView.vue'),
        meta: { title: 'Редактирование' },
        props: true,
      },
      {
        path: 'budget',
        name: 'budget',
        component: () => import('@/modules/budget/BudgetView.vue'),
        meta: { title: 'Бюджет' },
      },
      {
        path: 'travel',
        name: 'travel',
        component: () => import('@/modules/travel/TravelView.vue'),
        meta: { title: 'Путешествия' },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/ui/views/NotFoundView.vue'),
    meta: { title: 'Страница не найдена' },
  },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.afterEach((to) => {
  const title = (to.meta?.title as string) ?? 'MoneyFlow'
  document.title = `${title} — MoneyFlow`
})
