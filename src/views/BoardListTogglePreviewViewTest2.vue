<script setup>
import { ref, computed } from 'vue'
import PageIntro from '../components/PageIntro.vue'
import { alwaysVisibleBoardPosts } from '../data/boardListToggleExamples.js'

defineOptions({ name: 'BoardListTogglePreviewViewTest2' })

const isOptionalListVisible = ref(false)
const selectedVariant = ref('A')
const alwaysVisibleBoardPostsData = ref(alwaysVisibleBoardPosts)

// A: category와 views를 제외하고, 나머지 속성은 그대로 남긴다.
const optionalBoardPostsDataA = computed(() =>
  alwaysVisibleBoardPostsData.value
    .slice(0, 10)
    .map((post) =>
      Object.fromEntries(
        Object.entries(post).filter(([key]) => key !== 'category' && key !== 'views'),
      ),
    ),
)

// B: 화면에서 사용할 속성만 직접 골라 새 객체를 만든다.
const optionalBoardPostsDataB = computed(() =>
  alwaysVisibleBoardPostsData.value.slice(0, 10).map((post) => ({
    id: post.id,
    title: post.title,
    author: post.author,
    views: post.views,
  })),
)

// C: 각 게시글에 check 속성을 추가하고 checkVal01부터 checkVal10까지 값을 만든다.
const optionalBoardPostsDataC = computed(() =>
  alwaysVisibleBoardPostsData.value.slice(0, 10).map((post, index) => ({
    ...post,
    check: `checkVal${String(index + 1).padStart(2, '0')}`,
  })),
)

// D: 원본 속성은 유지하면서 title과 author만 새 값으로 덮어쓴다.
const optionalBoardPostsDataD = computed(() => {
  return alwaysVisibleBoardPostsData.value.slice(0, 10).map((post, index) => ({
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

const variantOptions = [
  { id: 'A', label: 'A · 일부 속성 제외' },
  { id: 'B', label: 'B · 필요한 속성만 선택' },
  { id: 'C', label: 'C · check 속성 추가' },
  { id: 'D', label: 'D · 제목·작성자 변경' },
]

const selectedPostsData = computed(() => {
  if (selectedVariant.value === 'A') return optionalBoardPostsDataA.value
  if (selectedVariant.value === 'B') return optionalBoardPostsDataB.value
  if (selectedVariant.value === 'C') return optionalBoardPostsDataC.value
  return optionalBoardPostsDataD.value
})

const selectedFields = computed(() =>
  selectedPostsData.value.length > 0 ? Object.keys(selectedPostsData.value[0]) : [],
)

const selectedVariantLabel = computed(
  () => variantOptions.find((option) => option.id === selectedVariant.value)?.label ?? '',
)

function toggleOptionalList() {
  isOptionalListVisible.value = !isOptionalListVisible.value
  console.log('isOptionalListVisible:', isOptionalListVisible.value)
  console.log(`optionalBoardPostsData${selectedVariant.value}:`, selectedPostsData.value)
}

function selectVariant(variant) {
  selectedVariant.value = variant
  isOptionalListVisible.value = true
  console.log(`optionalBoardPostsData${variant}:`, selectedPostsData.value)
}
</script>

<template>
  <v-container class="board-list-preview py-8 py-md-12">
    <PageIntro
      description="기본 목업데이터에서 필요한 필드를 제외·선택·추가·변경하는 네 가지 방법을 확인합니다."
      eyebrow="BOARD LIST PREVIEW · TEST 2"
      title="게시판 목업데이터 가공 예제"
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

    <v-card class="list-card mb-6" rounded="lg">
      <v-card-title>가공 방식 선택</v-card-title>
      <v-card-text>
        <div class="variant-buttons">
          <v-btn
            v-for="option in variantOptions"
            :key="option.id"
            :aria-pressed="selectedVariant === option.id"
            :variant="selectedVariant === option.id ? 'flat' : 'tonal'"
            color="primary"
            rounded="lg"
            @click="selectVariant(option.id)"
          >
            {{ option.label }}
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <section id="optional-post-list" aria-label="추가 게시글 목록">
      <v-card v-if="isOptionalListVisible" class="list-card" rounded="lg">
        <v-card-title>{{ selectedVariantLabel }}</v-card-title>
        <v-card-text>기본 게시글의 처음 10건을 가공한 결과입니다.</v-card-text>
        <div class="table-wrap">
          <v-table>
            <thead>
              <tr>
                <th v-for="field in selectedFields" :key="field" scope="col">
                  {{ fieldLabels[field] || field }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="post in selectedPostsData" :key="post.id">
                <template v-for="field in selectedFields" :key="field">
                  <th v-if="field === 'title'" class="post-title" scope="row">
                    {{ post[field] }}
                  </th>
                  <td v-else>{{ post[field] }}</td>
                </template>
              </tr>
            </tbody>
          </v-table>
        </div>
      </v-card>
    </section>

    <v-alert class="mt-6" type="info" variant="tonal">
      <strong>computed의 return 사용:</strong>
      한 줄 표현식은 <code>computed(() =&gt; 표현식)</code>처럼 자동으로 결과를 반환합니다. 여러
      문장이나 중간 변수가 필요하면 중괄호 블록을 쓰고 <code>return</code>을 명시해야 합니다. 이
      예제의 A·B·C는 간결한 암시적 반환, D는 명시적 반환을 사용했습니다. 단순 변환은 암시적 반환을,
      조건 분기나 여러 단계의 계산은 명시적 반환을 권장합니다.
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
</style>
