<template>
  <!-- Vuetify의 포커스 트랩과 ESC 닫기를 사용하며, 제목을 다이얼로그의 접근성 이름으로 연결한다. -->
  <v-dialog
    :model-value="isModalVisible && Boolean(selectedMovie)"
    aria-labelledby="movie-detail-title"
    max-width="560"
    @after-leave="emit('after-close')"
    @update:model-value="handleVisibilityChange"
  >
    <v-card v-if="selectedMovie" class="movie-detail" rounded="xl">
      <v-img
        :alt="`${selectedMovie.title} 포스터`"
        :src="selectedMovie.poster"
        aspect-ratio="1.5"
        class="movie-detail__image"
        cover
      />
      <v-card-text class="pa-6">
        <v-chip class="mb-3" color="secondary" size="small" variant="tonal">
          {{ selectedMovie.genre }}
        </v-chip>
        <h2 id="movie-detail-title" class="text-h5 font-weight-bold mb-2">
          {{ selectedMovie.title }}
        </h2>
        <p class="text-body-1 text-medium-emphasis">{{ selectedMovie.releaseYear }}년 개봉</p>
      </v-card-text>
      <v-divider />
      <v-card-actions class="pa-4">
        <v-spacer />
        <v-btn color="primary" rounded="lg" variant="flat" @click="emit('close-modal')">
          닫기
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
// 다이얼로그 닫힘은 부모 상태를 바꾸도록 이벤트로 알린다.
const emit = defineEmits(['close-modal', 'after-close'])

defineOptions({
  name: 'TestModal',
})

defineProps({
  isModalVisible: {
    type: Boolean,
    required: true,
  },
  // 초기 상태처럼 선택된 영화가 없을 수 있으므로 null을 허용한다.
  selectedMovie: {
    type: Object,
    default: null,
  },
})

function handleVisibilityChange(isVisible) {
  // ESC, 바깥 영역 클릭 등 다이얼로그 내부에서 발생한 닫힘도 부모 상태와 동기화한다.
  if (!isVisible) emit('close-modal')
}
</script>

<style scoped>
.movie-detail {
  overflow: hidden;
}

.movie-detail__image {
  max-height: 280px;
  background: #f0edf5;
}
</style>
