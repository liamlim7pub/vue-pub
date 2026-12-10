<script setup>
import TreeSearchTableContent from './TreeSearchTableContent.vue'
import { libraryCatalog } from '../../data/treeSearchTableCatalogs.js'

// 공통 동작은 TreeSearchTableContent에 맡기고, 이 래퍼는 공통 자료 데이터만 선택합니다.
// active를 전달해 탭 전환 시 이전 안내 메시지가 다시 노출되지 않도록 합니다.
defineProps({
  active: {
    type: Boolean,
    required: true,
  },
})
</script>

<template>
  <!-- catalog만 다르게 전달하므로 검색·팝업·테이블 동작을 한 곳에서 재사용합니다. -->
  <TreeSearchTableContent :active="active" :catalog="libraryCatalog" />
</template>
