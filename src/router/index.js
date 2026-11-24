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
    {
      path: '/test-deep',
      name: 'test-deep',
      component: () => import('../views/TestDeep.vue'),
    },
    {
      path: '/examples/accordion',
      name: 'vuetify-accordion',
      component: () => import('../views/VuetifyAccordionView.vue'),
    },
    {
      path: '/examples/table',
      name: 'vuetify-table',
      component: () => import('../views/VuetifyTableView.vue'),
    },
    {
      path: '/examples/form',
      name: 'vuetify-form',
      component: () => import('../views/VuetifyFormView.vue'),
    },
  ],
})

export default router
