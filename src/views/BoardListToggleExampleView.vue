<script setup>
import { ref } from 'vue'
import PageIntro from '../components/PageIntro.vue'
import { alwaysVisibleBoardPosts, optionalBoardPosts } from '../data/boardListToggleExamples.js'

defineOptions({ name: 'BoardListToggleExampleView' })

// false로 시작하므로 첫 화면에서는 기본 목록만 보인다.
const isOptionalListVisible = ref(false)
const generatedPosts = ref([])
const isGeneratedListVisible = ref(false)
const isGeneratingPosts = ref(false)

const nonReactiveExample = `let posts = []
const isVisible = ref(false)

async function openList() {
  isVisible.value = true
  posts = await loadPosts()
}`

const reactiveExample = `const posts = ref([])
const isVisible = ref(false)

async function openList() {
  const result = await loadPosts()
  posts.value = result
  isVisible.value = true
}`

// 버튼을 누를 때마다 ref의 현재 boolean 값을 반대로 바꾼다.
// .value가 바뀌면 Vue 반응성이 템플릿에 변경을 전파해 버튼 문구와 aria-expanded를 갱신하고,
// v-if 조건도 다시 평가되어 추가 목록을 DOM에 만들거나 제거한다.
function toggleOptionalList() {
  isOptionalListVisible.value = !isOptionalListVisible.value
}

async function loadGeneratedPosts() {
  // 실제 API 응답을 기다리는 상황을 재현하기 위해 잠시 지연한다.
  await new Promise((resolve) => setTimeout(resolve, 600))
  return optionalBoardPosts.map((post) => ({
    ...post,
    id: `generated-${post.id}`,
  }))
}

async function toggleGeneratedList() {
  if (isGeneratingPosts.value) return

  if (isGeneratedListVisible.value) {
    isGeneratedListVisible.value = false
    return
  }

  // 한 번 생성한 데이터는 보관해 다시 열 때는 기다리지 않고 표시한다.
  if (generatedPosts.value.length > 0) {
    isGeneratedListVisible.value = true
    return
  }

  isGeneratingPosts.value = true
  try {
    // 데이터를 먼저 ref에 저장한 다음 표시 상태를 켜서 빈 목록이 먼저 렌더링되지 않게 한다.
    generatedPosts.value = await loadGeneratedPosts()
    isGeneratedListVisible.value = true
  } finally {
    isGeneratingPosts.value = false
  }
}
</script>

<template>
  <v-container class="board-list-example py-8 py-md-12">
    <PageIntro
      description="기본 목록은 항상 표시하고, 추가 목록은 버튼과 boolean 상태, v-if로 열고 닫습니다."
      eyebrow="BOARD LIST · CONDITIONAL RENDERING"
      title="게시판 목록 표시 제어"
    >
      <template #actions>
        <v-btn
          :aria-expanded="isOptionalListVisible"
          aria-controls="optional-post-list"
          color="primary"
          rounded="lg"
          @click="toggleOptionalList"
        >
          {{ isOptionalListVisible ? '추가 목록 숨기기' : '추가 목록 보기' }}
        </v-btn>
      </template>
    </PageIntro>

    <v-card class="list-card mb-6" rounded="lg">
      <v-card-title class="text-h6">기본 게시글 목록</v-card-title>
      <v-card-text class="pt-0 text-body-2 text-medium-emphasis">
        이 목록은 별도의 표시 조건 없이 항상 렌더링됩니다.
      </v-card-text>
      <div class="table-wrap">
        <v-table>
          <caption class="sr-only">
            항상 표시되는 게시글 목록
          </caption>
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
            <tr v-for="post in alwaysVisibleBoardPosts" :key="post.id">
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

    <section aria-labelledby="optional-list-heading">
      <div class="optional-list-heading">
        <div>
          <h2 id="optional-list-heading" class="text-h6 font-weight-bold">
            조건에 따라 표시되는 추가 목록
          </h2>
          <p class="text-body-2 text-medium-emphasis mt-1">
            버튼을 누르면 boolean 값이 바뀌고, v-if가 true일 때만 목록 요소가 DOM에 생성됩니다.
          </p>
        </div>
        <v-chip :color="isOptionalListVisible ? 'success' : 'default'" size="small" variant="tonal">
          {{ isOptionalListVisible ? '표시 중' : '숨김' }}
        </v-chip>
      </div>

      <!-- aria-controls가 가리키는 컨테이너는 항상 두고, 실제 목록만 v-if로 생성·제거한다. -->
      <div id="optional-post-list">
        <v-card v-if="isOptionalListVisible" class="list-card" rounded="lg">
          <v-card-title class="text-h6">추가 게시글 목록</v-card-title>
          <v-card-text class="pt-0 text-body-2 text-medium-emphasis">
            목록 데이터 {{ optionalBoardPosts.length }}건을 표시하고 있습니다.
          </v-card-text>
          <div class="table-wrap">
            <v-table>
              <caption class="sr-only">
                버튼으로 표시 여부를 제어하는 추가 게시글 목록
              </caption>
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
                <tr v-for="post in optionalBoardPosts" :key="post.id">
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
        <p v-else class="hidden-message" role="status">
          추가 목록은 현재 숨겨져 있습니다. 위 버튼을 눌러 표시할 수 있습니다.
        </p>
      </div>
    </section>

    <v-card class="timing-guide mt-8" rounded="lg">
      <v-card-text class="pa-5 pa-md-6">
        <h2 class="text-h6 font-weight-bold">데이터 생성이 비동기일 때의 순서</h2>
        <p class="mt-2">
          지금 위 목록은 파일에서 동기적으로 가져오기 때문에 버튼을 누르는 순간 데이터가 이미
          준비되어 있습니다. 따라서 boolean을 바꾸는 것만으로 바로 표시됩니다.
        </p>
        <p class="mt-2">
          비동기 요청에서 표시 상태를 먼저 켜면 데이터가 도착하기 전 잠깐 빈 목록이 보일 수
          있습니다. 하지만 데이터도 <code>ref</code>에 저장되어 있다면 응답 후 Vue가 다시
          렌더링합니다. 계속 표시되지 않는 문제라면 순서만이 아니라 일반 변수에 데이터를 저장했거나,
          반응형 값을 갱신하지 않았거나, <code>v-if</code> 조건이 데이터 준비 후에도 false인
          경우인지 확인해야 합니다.
        </p>

        <div class="timing-examples">
          <div class="timing-example">
            <h3>문제가 생길 수 있는 방식</h3>
            <p>
              <code>posts</code>가 일반 변수라면 비동기 응답으로 값을 바꿔도 Vue가 변경을 감지하지
              못합니다. 처음 렌더에서 목록이 없다고 판단한 뒤 다시 확인할 계기가 없습니다.
            </p>
            <pre><code>{{ nonReactiveExample }}</code></pre>
          </div>
          <div class="timing-example">
            <h3>데이터를 준비한 뒤 표시하는 방식</h3>
            <p>
              목록을 <code>ref([])</code>로 만들고 응답을 <code>posts.value</code>에 저장한 뒤 표시
              상태를 켭니다. 데이터가 준비된 상태로 목록이 처음 렌더링됩니다.
            </p>
            <pre><code>{{ reactiveExample }}</code></pre>
          </div>
        </div>

        <div class="async-demo">
          <div>
            <h3 class="text-subtitle-1 font-weight-bold">비동기 생성 예제 실행</h3>
            <p class="text-body-2 mt-1">
              아래 버튼은 데이터 생성에 0.6초가 걸리는 상황을 흉내 냅니다. 생성 중에는 목록 대신
              상태 안내를 보여주고, 데이터 저장을 마친 후 목록을 엽니다.
            </p>
          </div>
          <v-btn
            :aria-expanded="isGeneratedListVisible"
            aria-controls="generated-post-list"
            color="primary"
            :loading="isGeneratingPosts"
            rounded="lg"
            @click="toggleGeneratedList"
          >
            {{
              isGeneratingPosts
                ? '데이터 생성 중'
                : isGeneratedListVisible
                  ? '비동기 목록 숨기기'
                  : '비동기 목록 생성 후 보기'
            }}
          </v-btn>
        </div>

        <div id="generated-post-list" class="mt-4">
          <p v-if="isGeneratingPosts" class="timing-status" role="status">
            게시글 데이터를 준비하고 있습니다.
          </p>
          <v-card
            v-else-if="isGeneratedListVisible"
            class="list-card"
            rounded="lg"
            variant="outlined"
          >
            <v-card-title class="text-h6">비동기로 생성한 게시글 목록</v-card-title>
            <div class="table-wrap">
              <v-table>
                <caption class="sr-only">
                  비동기 데이터 생성이 끝난 뒤 표시되는 게시글 목록
                </caption>
                <thead>
                  <tr>
                    <th scope="col">제목</th>
                    <th scope="col">분류</th>
                    <th scope="col">작성자</th>
                    <th scope="col">작성일</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="post in generatedPosts" :key="post.id">
                    <th class="post-title" scope="row">{{ post.title }}</th>
                    <td>{{ post.category }}</td>
                    <td>{{ post.author }}</td>
                    <td>{{ post.createdAt }}</td>
                  </tr>
                </tbody>
              </v-table>
            </div>
          </v-card>
          <p v-else class="timing-status" role="status">비동기 목록은 아직 생성하지 않았습니다.</p>
        </div>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<style scoped>
.board-list-example {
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

.optional-list-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.hidden-message {
  padding: 20px 24px;
  margin: 0;
  border: 1px dashed rgba(var(--v-theme-on-surface), 0.32);
  border-radius: 12px;
  color: rgb(var(--v-theme-on-surface));
}

.timing-guide {
  border: 1px solid rgba(var(--v-theme-on-surface), 0.14);
}

.timing-guide > .v-card-text > p,
.timing-example p,
.async-demo p {
  line-height: 1.75;
}

.timing-examples {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 20px;
}

.timing-example {
  min-width: 0;
  padding: 16px;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.14);
  border-radius: 12px;
}

.timing-example h3,
.async-demo h3 {
  margin: 0;
}

.timing-example p {
  margin: 8px 0 0;
}

.timing-example pre {
  overflow-x: auto;
  padding: 14px;
  margin: 12px 0 0;
  border-radius: 8px;
  background: rgb(var(--v-theme-surface-variant));
  color: rgb(var(--v-theme-on-surface-variant));
  font-family: ui-monospace, 'Cascadia Code', Consolas, monospace;
  font-size: 0.85rem;
  line-height: 1.65;
  white-space: pre;
}

.async-demo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 20px;
  margin-top: 20px;
  border-top: 1px solid rgba(var(--v-theme-on-surface), 0.14);
}

.async-demo p {
  margin-bottom: 0;
}

.timing-status {
  padding: 16px;
  margin: 0;
  border: 1px dashed rgba(var(--v-theme-on-surface), 0.32);
  border-radius: 10px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  clip-path: inset(50%);
}

@media (max-width: 600px) {
  .optional-list-heading {
    align-items: flex-start;
  }

  .timing-examples {
    grid-template-columns: 1fr;
  }

  .async-demo {
    align-items: stretch;
    flex-direction: column;
  }
}
</style>
