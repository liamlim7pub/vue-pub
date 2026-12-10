<script setup>
import TreeSearchTableContent from './TreeSearchTableContent.vue'
import { requestsCatalog } from '../../data/treeSearchTableCatalogs.js'

// 운영 요청도 공통 콘텐츠 컴포넌트를 사용하고, 자체 데이터와 탭 활성 여부를 전달합니다.
defineProps({
  active: {
    type: Boolean,
    required: true,
  },
})
</script>

<template>
  <!-- 공통 자료 탭과 상태는 서로 다른 TreeSearchTableContent 인스턴스 안에 보관됩니다. -->
  <TreeSearchTableContent :active="active" :catalog="requestsCatalog" />
</template>
