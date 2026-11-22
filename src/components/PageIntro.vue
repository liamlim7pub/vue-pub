<script setup>
defineProps({
  eyebrow: {
    type: String,
    default: '',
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
  <!-- 페이지마다 제목 영역의 간격과 액션 배치를 동일하게 유지하는 공통 헤더 -->
  <div class="page-intro mb-8">
    <div>
      <p v-if="eyebrow" class="text-overline text-primary font-weight-bold mb-2">
        {{ eyebrow }}
      </p>
      <h1 class="text-h4 text-md-h3 font-weight-bold mb-3">{{ title }}</h1>
      <p class="text-body-1 text-medium-emphasis">{{ description }}</p>
    </div>
    <div v-if="$slots.actions" class="page-intro__actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<style scoped>
.page-intro {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}

.page-intro__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 600px) {
  .page-intro {
    align-items: flex-start;
    flex-direction: column;
    gap: 16px;
  }
}
</style>
