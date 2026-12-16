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
      path: '/examples/aria',
      name: 'vuetify-aria',
      component: () => import('../views/AriaGuideView.vue'),
    },
    {
      path: '/examples/native-html',
      name: 'vuetify-native-html',
      component: () => import('../views/NativeHtmlGuideView.vue'),
    },
    {
      path: '/examples/patterns',
      name: 'vuetify-patterns',
      component: () => import('../views/PracticalPatternsView.vue'),
    },
    {
      path: '/examples/board-list-toggle',
      name: 'vuetify-board-list-toggle',
      component: () => import('../views/BoardListToggleExampleView.vue'),
    },
    {
      path: '/examples/board-list-preview',
      name: 'vuetify-board-list-preview',
      component: () => import('../views/BoardListTogglePreviewView.vue'),
    },
    {
      path: '/examples/board-list-preview-test',
      name: 'vuetify-board-list-preview-test',
      component: () => import('../views/BoardListTogglePreviewViewTest.vue'),
    },
    {
      path: '/examples/board-list-preview-test-2',
      name: 'vuetify-board-list-preview-test-2',
      component: () => import('../views/BoardListTogglePreviewViewTest2.vue'),
    },
    {
      path: '/examples/board-list-preview-test-3',
      name: 'vuetify-board-list-preview-test-3',
      component: () => import('../views/BoardListTogglePreviewViewTest3.vue'),
    },
    {
      path: '/examples/list-workflow/step-1',
      name: 'vuetify-list-workflow-step-1',
      component: () => import('../views/ListWorkflowStep1View.vue'),
    },
    {
      path: '/examples/list-workflow/step-2',
      name: 'vuetify-list-workflow-step-2',
      component: () => import('../views/ListWorkflowStep2View.vue'),
    },
    {
      path: '/examples/list-workflow/step-3',
      name: 'vuetify-list-workflow-step-3',
      component: () => import('../views/ListWorkflowStep3View.vue'),
    },
    {
      path: '/examples/list-workflow/step-4',
      name: 'vuetify-list-workflow-step-4',
      component: () => import('../views/ListWorkflowStep4View.vue'),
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
    {
      path: '/examples/search-form',
      name: 'vuetify-search-form',
      component: () => import('../views/searchtest/PageSearchForm.vue'),
    },
    {
      path: '/examples/checkbox-selection',
      name: 'vuetify-checkbox-selection',
      component: () => import('../views/PageCheckboxSelectionView.vue'),
    },
    {
      path: '/examples/checkbox-basic',
      name: 'vuetify-checkbox-basic',
      component: () => import('../views/PageCheckboxBasicView.vue'),
    },
    {
      path: '/examples/form-field-layout',
      name: 'vuetify-form-field-layout',
      component: () => import('../views/PageFormFieldLayoutView.vue'),
    },
    {
      path: '/examples/content-guide',
      name: 'vuetify-content-guide',
      component: () => import('../views/PageContentGuideView.vue'),
    },
    {
      path: '/examples/tree-search-table',
      name: 'vuetify-tree-search-table',
      component: () => import('../views/PageTreeSearchTableView.vue'),
    },
    {
      path: '/examples/tree-search-table-2',
      name: 'vuetify-tree-search-table-2',
      component: () => import('../views/PageTreeSearchTableView2.vue'),
    },
    {
      path: '/examples/meeting-room-roster',
      name: 'vuetify-meeting-room-roster',
      component: () => import('../views/PageMeetingRoomRosterView.vue'),
    },
    {
      path: '/examples/meeting-room-roster-2',
      name: 'vuetify-meeting-room-roster-2',
      component: () => import('../views/PageMeetingRoomRosterView2.vue'),
    },
  ],
})

export default router
