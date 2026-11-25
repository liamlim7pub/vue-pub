<script setup>
defineOptions({ name: 'ListWorkflowSearchBar' })

// defineModel을 사용해 부모의 searchQuery와 검색 입력을 v-model로 동기화한다.
const searchQuery = defineModel({ type: String, default: '' })

defineProps({
  resultCount: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <div class="search-bar">
    <v-text-field
      v-model="searchQuery"
      clearable
      density="comfortable"
      hide-details
      label="요청 검색"
      placeholder="사용자, 제목, 부서, 요청 번호"
      prepend-inner-icon="mdi-magnify"
      variant="outlined"
    />

    <!-- 검색 입력은 공유하고, 단계별 추가 정보는 named slot으로 삽입한다. -->
    <div class="search-bar__summary">
      <slot name="summary">
        <v-chip color="primary" prepend-icon="mdi-filter-variant" variant="tonal">
          {{ resultCount }}건
        </v-chip>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.06);
  background: rgb(var(--v-theme-surface));
}

.search-bar .v-input {
  max-width: 560px;
  flex: 1;
}

.search-bar :deep(.v-field) {
  border-radius: 14px;
  background: rgb(var(--v-theme-surface));
}

.search-bar__summary {
  display: flex;
  align-items: center;
  gap: 12px;
}

@media (max-width: 600px) {
  .search-bar {
    align-items: stretch;
    flex-direction: column;
    padding: 16px;
  }

  .search-bar .v-input {
    max-width: none;
  }

  .search-bar__summary {
    justify-content: space-between;
  }
}
</style>
