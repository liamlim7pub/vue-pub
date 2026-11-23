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
    </v-container>
  </v-app-bar>
</template>
