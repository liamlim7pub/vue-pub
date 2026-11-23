import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/board',
      name: 'board',
      component: () => import('../views/BoardView.vue'),
    },
    {
      path: '/board/new',
      name: 'board-create',
      component: () => import('../views/BoardPostCreateView.vue'),
    },
    {
      path: '/board/:id/edit',
      name: 'board-edit',
      component: () => import('../views/BoardPostEditView.vue'),
    },
    {
      path: '/board/:id',
      name: 'board-detail',
      component: () => import('../views/BoardPostDetailView.vue'),
    },
    {
      path: '/test',
      name: 'test',
      component: () => import('../views/Test.vue'),
    },
  ],
})

export default router
