<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <!-- 모든 페이지에서 재사용하는 상단 브랜드와 주요 이동 메뉴 -->
  <v-app-bar border="b" elevation="0">
    <v-container class="d-flex align-center py-0">
      <v-btn class="font-weight-bold" to="/" variant="text">
        <v-icon class="mr-2" icon="mdi-view-dashboard-outline" />
        Vue Pub
      </v-btn>

      <v-spacer />

      <v-btn :variant="route.name === 'home' ? 'tonal' : 'text'" to="/" exact> 홈 </v-btn>
      <v-btn :variant="route.name === 'board' ? 'tonal' : 'text'" to="/board"> 게시판 </v-btn>
      <v-btn :variant="route.name === 'test' ? 'tonal' : 'text'" to="/test"> 테스트 </v-btn>
      <v-btn :variant="route.name === 'test-deep' ? 'tonal' : 'text'" to="/test-deep">
        :deep()
      </v-btn>
      <v-menu>
        <template #activator="{ props }">
          <v-btn :variant="route.name?.startsWith('vuetify-') ? 'tonal' : 'text'" v-bind="props">
            Vuetify 예제
            <v-icon end icon="mdi-chevron-down" />
          </v-btn>
        </template>
        <v-list density="comfortable">
          <v-list-item
            :active="route.name === 'vuetify-accordion'"
            prepend-icon="mdi-view-agenda-outline"
            title="아코디언"
            to="/examples/accordion"
          />
          <v-list-item
            :active="route.name === 'vuetify-table'"
            prepend-icon="mdi-table"
            title="테이블"
            to="/examples/table"
          />
          <v-list-item
            :active="route.name === 'vuetify-form'"
            prepend-icon="mdi-form-select"
            title="입력 폼"
            to="/examples/form"
          />
        </v-list>
      </v-menu>
    </v-container>
  </v-app-bar>
</template>
