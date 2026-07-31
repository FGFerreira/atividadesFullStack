import { createRouter, createWebHistory } from 'vue-router'
import ConsumerLayout from '@/layouts/ConsumerLayout.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import HomeView from '@/views/HomeView.vue'
import ProductDetailView from '@/views/ProductDetailView.vue'
import CheckoutView from '@/views/CheckoutView.vue'
import AuthView from '@/views/AuthView.vue'
import AdminProductsView from '@/views/admin/AdminProductsView.vue'
import AdminReportsView from '@/views/admin/AdminReportsView.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/auth',
      name: 'Auth',
      component: AuthView,
    },
    {
      path: '/',
      component: ConsumerLayout,
      children: [
        {
          path: '',
          name: 'Home',
          component: HomeView,
        },
        {
          path: 'product/:id',
          name: 'ProductDetail',
          component: ProductDetailView,
          props: true,
        },
        {
          path: 'checkout',
          name: 'Checkout',
          component: CheckoutView,
          meta: { requiresAuth: true },
        },
      ],
    },
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAdmin: true },
      children: [
        {
          path: '',
          redirect: { name: 'AdminProducts' },
        },
        {
          path: 'products',
          name: 'AdminProducts',
          component: AdminProductsView,
          meta: { breadcrumb: 'Produtos' },
        },
        {
          path: 'reports',
          name: 'AdminReports',
          component: AdminReportsView,
          meta: { breadcrumb: 'Relatórios' },
        },
      ],
    },
  ],
})

router.beforeEach((to) => {
  const authStore = useAuthStore()

  // Auth page: redirect to Home if already authenticated
  if (to.name === 'Auth' && authStore.isAuthenticated) {
    return { name: 'Home' }
  }

  // Checkout Guard: requires authentication
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'Auth', query: { redirect: to.fullPath } }
  }

  // Role Guard: requires ADMIN role
  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    return { name: 'Home' }
  }

  return true
})

export default router