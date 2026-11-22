<script setup>
import { useCounterStore } from '../stores/counter'

const counter = useCounterStore()
</script>

<template>
  <v-container class="py-10">
    <v-card class="mx-auto pa-6" max-width="640" rounded="lg">
      <v-card-title class="text-h4 px-0">Vue 3 + Vuetify</v-card-title>
      <v-card-text class="px-0">
        <p class="text-body-1">
          라우터와 Pinia가 준비되었습니다. 이 화면을 시작점으로 프로젝트를 만들어 보세요.
        </p>
        <v-btn class="mt-4" color="primary" prepend-icon="mdi-plus" @click="counter.increment">
          클릭 수: {{ counter.clicks }}
        </v-btn>
      </v-card-text>
    </v-card>
  </v-container>
</template>
