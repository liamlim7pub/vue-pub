<script setup>
import { ref } from 'vue'
import PageIntro from '../components/PageIntro.vue'
import { alwaysVisibleBoardPosts, optionalBoardPosts } from '../data/boardListToggleExamples.js'

defineOptions({ name: 'BoardListTogglePreviewView' })

const isOptionalListVisible = ref(false)
const lists = [
  { id: 'basic-post-list', title: '기본 게시글 목록', posts: alwaysVisibleBoardPosts },
  {
    id: 'optional-post-list',
    title: '추가 게시글 목록',
    posts: optionalBoardPosts,
    optional: true,
  },
]
</script>

<template>
  <v-container class="board-list-preview py-8 py-md-12">
    <PageIntro
      description="기본 목록과 버튼으로 표시 여부를 바꾸는 추가 목록을 확인합니다."
      eyebrow="BOARD LIST PREVIEW"
      title="게시판 목록 미리보기"
    >
      <template #actions>
        <v-btn
          aria-controls="optional-post-list"
          :aria-expanded="isOptionalListVisible"
          color="primary"
          rounded="lg"
          @click="isOptionalListVisible = !isOptionalListVisible"
        >
          {{ isOptionalListVisible ? '추가 목록 숨기기' : '추가 목록 보기' }}
        </v-btn>
      </template>
    </PageIntro>

    <section
      v-for="list in lists"
      :id="list.id"
      :key="list.id"
      class="mb-6"
      :aria-label="list.title"
    >
      <v-card v-if="!list.optional || isOptionalListVisible" class="list-card" rounded="lg">
        <v-card-title>{{ list.title }}</v-card-title>
        <div class="table-wrap">
          <v-table>
            <thead>
              <tr>
                <th scope="col">제목</th>
                <th scope="col">분류</th>
                <th scope="col">작성자</th>
                <th scope="col">작성일</th>
                <th class="text-right" scope="col">조회</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="post in list.posts" :key="post.id">
                <th class="post-title" scope="row">{{ post.title }}</th>
                <td>{{ post.category }}</td>
                <td>{{ post.author }}</td>
                <td>{{ post.createdAt }}</td>
                <td class="text-right">{{ post.views }}</td>
              </tr>
            </tbody>
          </v-table>
        </div>
      </v-card>
    </section>
  </v-container>
</template>

<style scoped>
.board-list-preview {
  max-width: 1120px;
}

.list-card {
  border: 1px solid rgba(var(--v-theme-on-surface), 0.1);
}

.table-wrap {
  overflow-x: auto;
}

.table-wrap :deep(table) {
  min-width: 680px;
}

.post-title {
  min-width: 280px;
  text-align: left;
}
</style>
