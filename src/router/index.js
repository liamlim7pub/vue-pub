import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: () => import('../views/index.vue') },
    { path: '/modal', component: () => import('../views/AttendanceModalView.vue') },
    {
      path: '/componentized',
      component: () => import('../views/ComponentizedAttendanceView.vue'),
    },
    {
      path: '/content-layout',
      component: () => import('../views/AttendanceContentLayoutView.vue'),
    },
    { path: '/login', component: () => import('../views/LoginView.vue') },
    { path: '/new-password', component: () => import('../views/NewPasswordView.vue') },
  ],
})

export default router
