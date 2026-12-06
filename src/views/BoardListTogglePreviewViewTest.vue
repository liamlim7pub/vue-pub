<script setup>
import { ref, computed } from 'vue'
import PageIntro from '../components/PageIntro.vue'
import { alwaysVisibleBoardPosts } from '../data/boardListToggleExamples.js'

defineOptions({ name: 'BoardListTogglePreviewViewTest' })

// 추가 목록을 보여줄지 결정하는 상태값이다.
const isOptionalListVisible = ref(false)
// 기본 목업 배열을 ref로 감싸 화면에서 반응형으로 사용할 수 있게 한다.
const alwaysVisibleBoardPostsData = ref(alwaysVisibleBoardPosts)

// 기본 목록의 처음 5개에서 추가 목록 표시에 필요한 필드만 골라 새 배열을 만든다.
// ref를 읽기 때문에 기본 데이터가 바뀌면 이 목록도 다시 계산된다.
const optionalBoardPostsData = computed(() =>
  alwaysVisibleBoardPostsData.value.slice(0, 5).map((post) => ({
    id: post.id,
    title: post.title,
    author: post.author,
    views: post.views,
  })),
)

// 페이지가 처음 열릴 때 만들어진 추가 목록을 확인할 수 있다.
console.log('초기 optionalBoardPostsData:', optionalBoardPostsData.value)

function toggleOptionalList() {
  // 현재 boolean 값을 반대로 바꿔 목록을 열거나 닫는다.
  isOptionalListVisible.value = !isOptionalListVisible.value
  // 버튼을 누른 뒤 표시 상태와 목록 데이터를 개발자 도구 콘솔에서 확인한다.
  console.log('isOptionalListVisible:', isOptionalListVisible.value)
  console.log('optionalBoardPostsData:', optionalBoardPostsData.value)
}
</script>

<template>
  <v-container class="board-list-preview py-8 py-md-12">
    <PageIntro
      description="버튼 클릭에 따른 표시 상태와 추가 목록 데이터를 콘솔에서 확인합니다."
      eyebrow="BOARD LIST PREVIEW · TEST"
      title="게시판 목록 비동기 표시 실험"
    >
      <template #actions>
        <v-btn
          aria-controls="optional-post-list"
          :aria-expanded="isOptionalListVisible"
          color="primary"
          rounded="lg"
          @click="toggleOptionalList"
        >
          {{ isOptionalListVisible ? '추가 목록 숨기기' : '추가 목록 보기' }}
        </v-btn>
      </template>
    </PageIntro>

    <section class="mb-6" aria-label="항상 표시되는 기본 게시글 목록">
      <v-card class="list-card" rounded="lg">
        <v-card-title>기본 게시글 목록</v-card-title>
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
              <tr v-for="post in alwaysVisibleBoardPostsData" :key="post.id">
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

    <section id="optional-post-list" aria-label="추가 게시글 목록">
      <!-- 표시 상태가 true일 때만 추가 목록을 화면에 렌더링한다. -->
      <v-card v-if="isOptionalListVisible" class="list-card" rounded="lg">
        <v-card-title>추가 게시글 목록</v-card-title>
        <p v-if="optionalBoardPostsData.length === 0" class="empty-message">
          표시 상태는 켜졌지만 게시글 데이터가 화면에 반영되지 않았습니다.
        </p>
        <div class="table-wrap">
          <v-table v-if="optionalBoardPostsData.length > 0">
            <thead>
              <tr>
                <th scope="col">제목</th>
                <th scope="col">작성자</th>
                <th class="text-right" scope="col">조회</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="post in optionalBoardPostsData" :key="post.id">
                <th class="post-title" scope="row">{{ post.title }}</th>
                <td>{{ post.author }}</td>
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
  min-width: 480px;
}

.post-title {
  min-width: 280px;
  text-align: left;
}

.empty-message {
  padding: 16px;
  margin: 0;
  border: 1px dashed rgba(var(--v-theme-on-surface), 0.32);
  border-radius: 10px;
}
</style>
