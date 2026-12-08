<script setup>
import { ref } from 'vue'
import SearchSelectList from './SearchSelectList.vue'

const candidates = ref([
  { id: 101, label: '회의실 A (6인)', sub: '본관 3층' },
  { id: 102, label: '회의실 B (12인)', sub: '본관 4층' },
  { id: 103, label: '포커스룸 1 (2인)', sub: '별관 2층' },
  { id: 104, label: '대회의실 (40인)', sub: '본관 1층' },
])

const selectedIds = ref([])

function onSearch(keyword) {
  console.log('검색 실행:', keyword)
}
</script>

<template>
  <SearchSelectList
    v-model:selected-ids="selectedIds"
    :items="candidates"
    placeholder="회의실명 또는 층 입력"
    @search="onSearch"
  />
</template>
