<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import EmptyState from '../components/EmptyState.vue'
import PageIntro from '../components/PageIntro.vue'
import { useBoardStore } from '../stores/board'

const board = useBoardStore()
const route = useRoute()
const router = useRouter()

// URL ID로 게시글을 찾아 직접 주소로 진입해도 같은 상세 화면을 표시한다.
const post = computed(() => board.posts.find((item) => item.id === Number(route.params.id)) ?? null)

// 상세 페이지 진입 시 조회 수를 한 번 증가시킨다.
watch(
  () => post.value?.id,
  (id) => {
    if (id !== undefined) board.recordView(id)
  },
  { immediate: true },
)

function formatDate(value) {
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(`${value}T00:00:00`))
}

function editPost() {
  if (post.value) router.push({ name: 'board-edit', params: { id: post.value.id } })
}
</script>

<template>
  <v-container class="post-detail-page py-8 py-md-12">
    <template v-if="post">
      <PageIntro
        :description="`${post.author} · ${formatDate(post.createdAt)} · 조회 ${post.views}`"
        :title="post.title"
        :eyebrow="post.category"
      >
        <template #actions>
          <v-btn prepend-icon="mdi-arrow-left" to="/board" variant="text">목록</v-btn>
          <v-btn color="primary" prepend-icon="mdi-pencil-outline" @click="editPost">수정</v-btn>
        </template>
      </PageIntro>

      <!-- 상세 내용을 독립 페이지에 표시해 URL 공유와 새로고침을 지원한다. -->
      <v-card rounded="lg">
        <v-card-text class="post-content pa-6 pa-md-8 text-body-1">
          {{ post.content }}
        </v-card-text>
        <v-divider />
        <v-card-actions class="pa-4">
          <v-btn prepend-icon="mdi-arrow-left" to="/board" variant="text">목록으로</v-btn>
          <v-spacer />
          <v-btn color="primary" variant="tonal" @click="editPost">게시글 수정</v-btn>
        </v-card-actions>
      </v-card>
    </template>
    <EmptyState
      v-else
      description="목록으로 돌아가 다른 게시글을 선택해 주세요."
      title="게시글을 찾을 수 없습니다"
    >
      <v-btn color="primary" to="/board">게시판으로 이동</v-btn>
    </EmptyState>
  </v-container>
</template>

<style scoped>
.post-detail-page {
  max-width: 880px;
}

.post-content {
  min-height: 240px;
  white-space: pre-wrap;
}
</style>
