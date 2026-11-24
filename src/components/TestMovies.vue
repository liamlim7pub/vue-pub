<template>
  <v-row v-if="movieData.length" class="movie-grid">
    <v-col v-for="movie in movieData" :key="movie.id" cols="12" sm="6" lg="4">
      <v-card class="movie-card h-100" rounded="xl">
        <v-img
          :alt="`${movie.title} 포스터`"
          :src="movie.poster"
          aspect-ratio="0.76"
          class="movie-card__poster"
          cover
        >
          <template #placeholder>
            <div class="movie-card__placeholder">
              <v-progress-circular color="primary" indeterminate />
            </div>
          </template>
        </v-img>

        <v-card-item>
          <template #title>
            <h3 class="movie-card__title" :style="movie.textColor">{{ movie.title }}</h3>
          </template>
          <template #subtitle> {{ movie.releaseYear }}년 개봉 </template>
        </v-card-item>

        <v-card-text class="pt-1">
          <v-chip color="secondary" prepend-icon="mdi-tag-outline" size="small" variant="tonal">
            {{ movie.genre }}
          </v-chip>
        </v-card-text>

        <v-spacer />
        <v-divider />
        <v-card-actions class="movie-card__actions px-4 py-3">
          <!-- 버튼 이름에 영화 제목을 넣어 아이콘만으로 의미가 전달되지 않는 문제를 막는다. -->
          <v-btn
            :aria-label="`${movie.title} 좋아요 ${movie.likes}개`"
            color="error"
            :prepend-icon="movie.likes ? 'mdi-heart' : 'mdi-heart-outline'"
            rounded="lg"
            variant="tonal"
            @click="emit('increment-likes', movie.id)"
          >
            {{ movie.likes }}
          </v-btn>
          <v-spacer />
          <!-- 버튼 DOM을 부모에 전달해 다이얼로그가 닫힌 뒤 키보드 포커스를 복귀한다. -->
          <v-btn
            :aria-label="`${movie.title} 상세 보기`"
            color="primary"
            append-icon="mdi-arrow-right"
            rounded="lg"
            variant="text"
            @click="emit('show-modal', movie.id, $event.currentTarget)"
          >
            상세 보기
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>

  <v-card v-else class="movie-empty pa-8 text-center" role="status" rounded="xl" variant="tonal">
    <v-avatar class="mb-4" color="primary" size="56" variant="tonal">
      <v-icon icon="mdi-movie-search-outline" size="28" />
    </v-avatar>
    <h2 class="text-h6 mb-2">검색 결과가 없습니다</h2>
    <p class="text-body-2 text-medium-emphasis">다른 제목으로 검색하거나 전체보기를 눌러 보세요.</p>
  </v-card>
</template>

<script setup>
// 자식은 영화 데이터를 표시하고, 사용자 동작은 부모가 처리하도록 ID와 함께 이벤트를 전달한다.
const emit = defineEmits(['increment-likes', 'show-modal'])

defineOptions({
  name: 'TestMovies',
})

// 목록은 부모가 소유하므로 이 컴포넌트에서는 변경하지 않고 읽기 전용 prop으로 받는다.
defineProps({
  movieData: {
    type: Array,
    required: true,
  },
})
</script>

<style scoped>
.movie-grid {
  align-items: stretch;
}

.movie-card {
  overflow: hidden;
  border: 1px solid rgb(var(--v-theme-on-surface), 0.08);
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;
}

.movie-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 34px rgb(22 18 42 / 12%);
}

.movie-card__poster {
  background: #f0edf5;
}

.movie-card__placeholder {
  display: grid;
  height: 100%;
  place-items: center;
}

.movie-card__title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 700;
}

.movie-card__actions {
  min-height: 64px;
}

.movie-empty {
  padding-block: 48px !important;
}

@media (prefers-reduced-motion: reduce) {
  .movie-card {
    transition: none;
  }

  .movie-card:hover {
    transform: none;
  }
}
</style>
