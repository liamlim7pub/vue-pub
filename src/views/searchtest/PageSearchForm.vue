<script setup>
import TebSearchForm from './TebSearchForm.vue'
import { MOCK_SEARCH_DATA } from './searchFormMockData.js'

const searchFormItems = MOCK_SEARCH_DATA
</script>

<template>
  <v-container class="py-6">
    <h1 class="text-h5 mb-4">검색 자동완성 예제</h1>
    <TebSearchForm :items="searchFormItems" />
  </v-container>
</template>
