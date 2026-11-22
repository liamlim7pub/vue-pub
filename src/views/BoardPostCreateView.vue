<script setup>
import { useRouter } from 'vue-router'
import BoardPostForm from '../components/BoardPostForm.vue'
import PageIntro from '../components/PageIntro.vue'
import { BOARD_CATEGORIES, useBoardStore } from '../stores/board'

const board = useBoardStore()
const router = useRouter()

function cancel() {
  router.push({ name: 'board' })
}

// 새 글을 목업 저장소에 추가하고, 생성된 게시글의 상세 페이지로 이동한다.
function createPost(fields) {
  const post = board.createPost(fields)
  router.push({ name: 'board-detail', params: { id: post.id } })
}
</script>

<template>
  <v-container class="post-form-page py-8 py-md-12">
    <PageIntro
      description="제목, 작성자, 분류와 내용을 입력해 새 게시글을 등록합니다."
      eyebrow="NEW POST"
      title="게시글 작성"
    />

    <!-- 작성 폼은 팝업이 아닌 전용 URL 페이지에서 표시한다. -->
    <BoardPostForm
      :categories="BOARD_CATEGORIES"
      submit-label="게시글 등록"
      @cancel="cancel"
      @save="createPost"
    />
  </v-container>
</template>

<style scoped>
.post-form-page {
  max-width: 880px;
}
</style>
