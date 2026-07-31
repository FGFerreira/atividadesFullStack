import { createRouter, createWebHistory } from 'vue-router'
import ConsumerLayout from '@/layouts/ConsumerLayout.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import HomeView from '@/views/HomeView.vue'
import ProductDetailView from '@/views/ProductDetailView.vue'
import CheckoutView from '@/views/CheckoutView.vue'
import AdminProductsView from '@/views/admin/AdminProductsView.vue'
import AdminReportsView from '@/views/admin/AdminReportsView.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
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

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  // Checkout Guard: requires authentication
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'Home', query: { login: 'required' } })
    return
  }

  // Role Guard: requires ADMIN role
  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    next({ name: 'Home' })
    return
  }

  next()
})

export default router
