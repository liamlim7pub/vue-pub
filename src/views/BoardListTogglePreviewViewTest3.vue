<script setup>
import { ref, computed } from 'vue'
import PageIntro from '../components/PageIntro.vue'
import { alwaysVisibleBoardPosts } from '../data/boardListToggleExamples.js'

defineOptions({ name: 'BoardListTogglePreviewViewTest3' })

const alwaysVisibleBoardPostsData = ref(alwaysVisibleBoardPosts)

// .value 판단 기준: alwaysVisibleBoardPosts는 가져온 일반 배열이므로 스크립트에서도 .value를 붙이지 않는다.
// alwaysVisibleBoardPostsData는 ref이므로 스크립트/computed에서 읽을 때 .value를 붙인다.
// 템플릿에서는 최상위 ref가 자동으로 풀리므로 v-for에서 alwaysVisibleBoardPostsData처럼 쓴다.
// 아래 A-D는 일반 배열을 사용하므로 초기 변환은 되지만, 원본 변경을 computed가 추적하지는 않는다.
// A-D 결과도 반응형 원본 변경에 맞춰 갱신하려면 alwaysVisibleBoardPostsData.value를 읽어야 한다.
// A: 기본 데이터에서 category와 views만 제외하고 나머지 속성을 유지한다.
const optionalBoardPostsDataA = computed(() =>
  alwaysVisibleBoardPosts
    .slice(0, 10)
    .map((post) =>
      Object.fromEntries(
        Object.entries(post).filter(([key]) => key !== 'category' && key !== 'views'),
      ),
    ),
)

// B: 사용할 필드만 골라 각 게시글을 새 객체로 만든다.
const optionalBoardPostsDataB = computed(() =>
  alwaysVisibleBoardPosts.slice(0, 10).map((post) => ({
    id: post.id,
    title: post.title,
    author: post.author,
    views: post.views,
  })),
)

// C: 기본 필드는 유지하고 게시글 순번을 두 자리 check 값으로 추가한다.
const optionalBoardPostsDataC = computed(() =>
  alwaysVisibleBoardPosts.slice(0, 10).map((post, index) => ({
    ...post,
    check: `checkVal${String(index + 1).padStart(2, '0')}`,
  })),
)

// D: 기본 필드는 유지하면서 title과 author만 새 값으로 덮어쓴다.
const optionalBoardPostsDataD = computed(() => {
  return alwaysVisibleBoardPosts.slice(0, 10).map((post, index) => ({
    ...post,
    title: `변경된 게시글 제목 ${index + 1}`,
    author: `테스트 작성자 ${String(index + 1).padStart(2, '0')}`,
  }))
})

const fieldLabels = {
  id: 'ID',
  title: '제목',
  category: '분류',
  author: '작성자',
  createdAt: '작성일',
  views: '조회',
  check: '추가 필드',
}

const listSources = [
  { id: 'base', label: '기본 목록 · alwaysVisibleBoardPostsData' },
  { id: 'A', label: 'A · optionalBoardPostsDataA' },
  { id: 'B', label: 'B · optionalBoardPostsDataB' },
  { id: 'C', label: 'C · optionalBoardPostsDataC' },
  { id: 'D', label: 'D · optionalBoardPostsDataD' },
]

// 선택된 목록 종류와 하단에 담아 둔 개별 게시물을 반응형 상태로 관리한다.
const selectedSourceId = ref('base')
const storedPosts = ref([])
let nextStoredPostId = 0

function getSourcePosts(sourceId) {
  // 목록 종류에 맞는 원본 또는 computed 결과 배열을 반환한다.
  const dataSources = {
    base: alwaysVisibleBoardPostsData.value,
    A: optionalBoardPostsDataA.value,
    B: optionalBoardPostsDataB.value,
    C: optionalBoardPostsDataC.value,
    D: optionalBoardPostsDataD.value,
  }

  return dataSources[sourceId]
}

// 버튼에서 선택한 목록 종류를 기준으로 화면의 제목, 행, 열을 계산한다.
const selectedSource = computed(() =>
  listSources.find((source) => source.id === selectedSourceId.value),
)
const selectedPosts = computed(() => getSourcePosts(selectedSourceId.value))
const selectedPostFields = computed(() =>
  selectedPosts.value.length > 0 ? Object.keys(selectedPosts.value[0]) : [],
)
const storedPostFields = computed(() =>
  // 서로 다른 형태의 게시물을 함께 보관할 수 있도록 모든 필드명을 합친다.
  Array.from(new Set(storedPosts.value.flatMap(({ post }) => Object.keys(post)))),
)

function addPostToStorage(post) {
  // 클릭된 행의 게시물 하나만 복사해 보관한다. 원본 목록은 수정하지 않는다.
  storedPosts.value.push({
    id: `stored-post-${++nextStoredPostId}`,
    sourceLabel: selectedSource.value.label,
    post: { ...post },
  })
}

function removeStoredPost(postId) {
  // 선택한 보관 항목만 제거한다.
  storedPosts.value = storedPosts.value.filter((item) => item.id !== postId)
}

function clearStoredPosts() {
  // 보관 목록 전체를 비운다.
  storedPosts.value = []
}
</script>

<template>
  <v-container class="board-list-preview py-8 py-md-12">
    <PageIntro
      description="목록 유형을 선택한 뒤, 보관할 게시물 행의 버튼을 누르세요."
      eyebrow="BOARD LIST PREVIEW · TEST 3"
      title="게시물 행 단위 선택 및 보관"
    />

    <v-card class="list-card mb-6" rounded="lg">
      <v-card-title>목록 유형 선택</v-card-title>
      <v-card-text>
        <div class="variant-buttons">
          <v-btn
            v-for="option in listSources"
            :key="option.id"
            :aria-pressed="selectedSourceId === option.id"
            :variant="selectedSourceId === option.id ? 'flat' : 'tonal'"
            color="primary"
            rounded="lg"
            @click="selectedSourceId = option.id"
          >
            {{ option.label }}
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <section class="mb-8" aria-label="선택한 유형의 게시물 목록">
      <v-card class="list-card" rounded="lg">
        <v-card-title>{{ selectedSource.label }}</v-card-title>
        <v-card-text>{{ selectedPosts.length }}건 · 각 행의 보관 버튼으로 개별 추가</v-card-text>
        <div class="table-wrap">
          <v-table>
            <thead>
              <tr>
                <th v-for="field in selectedPostFields" :key="field" scope="col">
                  {{ fieldLabels[field] || field }}
                </th>
                <th scope="col">보관</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="post in selectedPosts" :key="post.id">
                <template v-for="field in selectedPostFields" :key="field">
                  <th v-if="field === 'title'" class="post-title" scope="row">
                    {{ post[field] }}
                  </th>
                  <td v-else>{{ post[field] }}</td>
                </template>
                <td>
                  <!-- 현재 행의 post만 전달하므로 목록 전체가 아니라 한 게시물만 보관된다. -->
                  <v-btn
                    :aria-label="`${post.title} 게시물을 보관 영역에 추가`"
                    color="primary"
                    size="small"
                    variant="tonal"
                    @click="addPostToStorage(post)"
                  >
                    담기
                  </v-btn>
                </td>
              </tr>
            </tbody>
          </v-table>
        </div>
      </v-card>
    </section>

    <section aria-labelledby="stored-posts-heading">
      <div class="storage-heading">
        <h2 id="stored-posts-heading" class="text-h6 font-weight-bold">선택한 게시물 보관 영역</h2>
        <v-btn
          v-if="storedPosts.length > 0"
          color="error"
          rounded="lg"
          variant="text"
          @click="clearStoredPosts"
        >
          보관 게시물 비우기
        </v-btn>
      </div>

      <p v-if="storedPosts.length === 0" class="empty-message">
        위 목록의 게시물 행에서 <strong>담기</strong>를 누르면 이곳에 추가됩니다.
      </p>

      <v-card v-else class="list-card" rounded="lg">
        <v-card-title>보관된 게시물 {{ storedPosts.length }}건</v-card-title>
        <div class="table-wrap">
          <v-table>
            <thead>
              <tr>
                <th scope="col">가져온 목록</th>
                <th v-for="field in storedPostFields" :key="field" scope="col">
                  {{ fieldLabels[field] || field }}
                </th>
                <th scope="col">관리</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in storedPosts" :key="item.id">
                <td>{{ item.sourceLabel }}</td>
                <template v-for="field in storedPostFields" :key="field">
                  <th v-if="field === 'title'" class="post-title" scope="row">
                    {{ item.post[field] ?? '—' }}
                  </th>
                  <td v-else>{{ item.post[field] ?? '—' }}</td>
                </template>
                <td>
                  <v-btn
                    :aria-label="`${item.post.title} 게시물 보관에서 제거`"
                    color="error"
                    size="small"
                    variant="text"
                    @click="removeStoredPost(item.id)"
                  >
                    제거
                  </v-btn>
                </td>
              </tr>
            </tbody>
          </v-table>
        </div>
      </v-card>
    </section>

    <v-alert class="mt-6" type="info" variant="tonal">
      <strong>computed의 return 사용:</strong>
      한 줄 표현식은 <code>computed(() =&gt; 표현식)</code>처럼 자동으로 결과를 반환합니다. 여러
      문장이나 중간 변수가 필요하면 중괄호 블록을 쓰고 <code>return</code>을 명시해야 합니다.
      A·B·C는 암시적 반환, D는 명시적 반환을 사용했습니다. 여기서 <code>담기</code>는 목록 전체가
      아닌 클릭한 게시물 하나만 보관합니다.
    </v-alert>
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

.variant-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.storage-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
}

.empty-message {
  padding: 16px;
  margin: 0 0 16px;
  border: 1px dashed rgba(var(--v-theme-on-surface), 0.32);
  border-radius: 10px;
}
</style>
