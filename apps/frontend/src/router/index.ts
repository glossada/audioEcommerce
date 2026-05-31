import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // ─── Public ───────────────────────────────────────────────────────────────
    {
      path: '/',
      component: () => import('@/layouts/DefaultLayout.vue'),
      children: [
        { path: '', name: 'home', component: () => import('@/pages/HomePage.vue') },
        { path: 'productos', name: 'products', component: () => import('@/pages/ProductsPage.vue') },
        { path: 'productos/:slug', name: 'product-detail', component: () => import('@/pages/ProductDetailPage.vue') },
        { path: 'carrito', name: 'cart', component: () => import('@/pages/CartPage.vue') },
        { path: 'checkout', name: 'checkout', component: () => import('@/pages/CheckoutPage.vue'), meta: { requiresAuth: true } },
        { path: 'perfil', name: 'profile', component: () => import('@/pages/ProfilePage.vue'), meta: { requiresAuth: true } },
      ],
    },
    // ─── Auth ─────────────────────────────────────────────────────────────────
    {
      path: '/auth',
      component: () => import('@/layouts/AuthLayout.vue'),
      children: [
        { path: 'login', name: 'login', component: () => import('@/pages/auth/LoginPage.vue') },
        { path: 'registro', name: 'register', component: () => import('@/pages/auth/RegisterPage.vue') },
      ],
    },
    // ─── Admin ────────────────────────────────────────────────────────────────
    {
      path: '/admin',
      component: () => import('@/layouts/AdminLayout.vue'),
      meta: { requiresAuth: true, requiresAdmin: true },
      children: [
        { path: '', name: 'admin-dashboard', component: () => import('@/pages/admin/DashboardPage.vue') },
        { path: 'productos', name: 'admin-products', component: () => import('@/pages/admin/ProductsPage.vue') },
        { path: 'pedidos', name: 'admin-orders', component: () => import('@/pages/admin/OrdersPage.vue') },
        { path: 'banners', name: 'admin-banners', component: () => import('@/pages/admin/BannersPage.vue') },
        { path: 'promociones', name: 'admin-promotions', component: () => import('@/pages/admin/PromotionsPage.vue') },
        { path: 'categorias', name: 'admin-categories', component: () => import('@/pages/admin/CategoriesPage.vue') },
        { path: 'atributos', name: 'admin-attributes', component: () => import('@/pages/admin/AttributesPage.vue') },
        { path: 'usuarios', name: 'admin-users', component: () => import('@/pages/admin/UsersPage.vue') },
      ],
    },
    // ─── Fallback ─────────────────────────────────────────────────────────────
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/pages/NotFoundPage.vue') },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isLoggedIn) return { name: 'login' }
  if (to.meta.requiresAdmin && !auth.isAdmin) return { name: 'home' }
})

export default router
