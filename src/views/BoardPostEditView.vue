<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BoardPostForm from '../components/BoardPostForm.vue'
import EmptyState from '../components/EmptyState.vue'
import PageIntro from '../components/PageIntro.vue'
import { BOARD_CATEGORIES, useBoardStore } from '../stores/board'

const board = useBoardStore()
const route = useRoute()
const router = useRouter()

// URL의 게시글 ID에 맞는 데이터만 폼에 전달하고, 잘못된 주소는 안내한다.
const post = computed(() => board.posts.find((item) => item.id === Number(route.params.id)) ?? null)

function cancel() {
  router.push(
    post.value ? { name: 'board-detail', params: { id: post.value.id } } : { name: 'board' },
  )
}

// 기존 게시글을 갱신하고 저장된 내용을 확인할 수 있는 상세 페이지로 이동한다.
function updatePost(fields) {
  if (!post.value) return

  const updatedPost = board.updatePost(post.value.id, fields)
  router.push({ name: 'board-detail', params: { id: updatedPost.id } })
}
</script>

<template>
  <v-container class="post-form-page py-8 py-md-12">
    <template v-if="post">
      <PageIntro
        description="게시글 내용을 수정한 뒤 저장해 주세요."
        eyebrow="EDIT POST"
        title="게시글 수정"
      />

      <!-- 기존 값이 채워진 공통 폼을 사용해 작성 페이지와 입력 규칙을 공유한다. -->
      <BoardPostForm
        :categories="BOARD_CATEGORIES"
        :post="post"
        submit-label="수정 저장"
        @cancel="cancel"
        @save="updatePost"
      />
    </template>
    <EmptyState
      v-else
      description="목록으로 돌아가 다른 게시글을 선택해 주세요."
      title="수정할 게시글을 찾을 수 없습니다"
    >
      <v-btn color="primary" to="/board">게시판으로 이동</v-btn>
    </EmptyState>
  </v-container>
</template>

<style scoped>
.post-form-page {
  max-width: 880px;
}
</style>
