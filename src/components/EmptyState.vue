<script setup>
defineProps({
  icon: {
    type: String,
    default: 'mdi-inbox-outline',
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <!-- 검색 결과가 없거나 데이터가 비었을 때 페이지 간 재사용하는 안내 상태 -->
  <div class="empty-state text-center pa-8">
    <v-avatar class="mb-4" color="primary" size="56" variant="tonal">
      <v-icon :icon="icon" size="28" />
    </v-avatar>
    <h3 class="text-h6 mb-2">{{ title }}</h3>
    <p class="text-body-2 text-medium-emphasis mb-5">{{ description }}</p>
    <slot />
  </div>
</template>
