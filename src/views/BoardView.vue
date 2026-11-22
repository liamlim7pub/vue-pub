<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import EmptyState from '../components/EmptyState.vue'
import PageIntro from '../components/PageIntro.vue'
import { BOARD_CATEGORIES, useBoardStore } from '../stores/board'

const board = useBoardStore()
const router = useRouter()
const searchQuery = ref('')
const selectedCategory = ref('전체')
const currentPage = ref(1)
const pageSize = 5
const categoryOptions = ['전체', ...BOARD_CATEGORIES]

const isDeleteDialogOpen = ref(false)
const postToDelete = ref(null)
const feedbackVisible = ref(false)
const feedbackMessage = ref('')
const feedbackColor = ref('success')

// 검색어와 카테고리를 목업 목록에 적용하며, 일치 항목은 입력 즉시 갱신한다.
const filteredPosts = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase('ko-KR')

  return board.posts.filter((post) => {
    const matchesCategory =
      selectedCategory.value === '전체' || post.category === selectedCategory.value
    const searchableText = `${post.title} ${post.content} ${post.author}`.toLocaleLowerCase('ko-KR')
    return matchesCategory && (!query || searchableText.includes(query))
  })
})

// 페이지 이동에 필요한 글만 노출하고, 필터 변경 시 첫 페이지부터 다시 보여준다.
const pageCount = computed(() => Math.max(1, Math.ceil(filteredPosts.value.length / pageSize)))
const visiblePosts = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredPosts.value.slice(start, start + pageSize)
})

watch([searchQuery, selectedCategory], () => {
  currentPage.value = 1
})

// 삭제로 마지막 페이지가 사라지면 유효한 페이지 번호로 자동 보정한다.
watch(pageCount, (count) => {
  if (currentPage.value > count) currentPage.value = count
})

function formatDate(value) {
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(`${value}T00:00:00`))
}

function openCreate() {
  router.push({ name: 'board-create' })
}

function openEdit(post) {
  router.push({ name: 'board-edit', params: { id: post.id } })
}

// 행 또는 상세 버튼을 누르면 해당 게시글 URL로 이동한다.
function openDetails(post) {
  router.push({ name: 'board-detail', params: { id: post.id } })
}

function requestDelete(post) {
  postToDelete.value = post
  isDeleteDialogOpen.value = true
}

// 삭제 전 공통 확인창을 거치며, 처리 결과를 스낵바로 사용자에게 알린다.
function deletePost() {
  if (!postToDelete.value) return

  try {
    board.deletePost(postToDelete.value.id)
    showFeedback('게시글을 삭제했습니다.')
  } catch (error) {
    showFeedback(error instanceof Error ? error.message : '게시글을 삭제하지 못했습니다.', 'error')
  } finally {
    isDeleteDialogOpen.value = false
    postToDelete.value = null
  }
}

function clearFilters() {
  searchQuery.value = ''
  selectedCategory.value = '전체'
}

function showFeedback(message, color = 'success') {
  feedbackMessage.value = message
  feedbackColor.value = color
  feedbackVisible.value = true
}
</script>

<template>
  <v-container class="board-page py-8 py-md-12">
    <PageIntro
      description="필요한 소식을 검색하고, 게시글을 자유롭게 관리해 보세요."
      eyebrow="COMMUNITY BOARD"
      title="게시판"
    >
      <template #actions>
        <v-btn color="primary" prepend-icon="mdi-plus" rounded="lg" @click="openCreate">
          새 게시글
        </v-btn>
      </template>
    </PageIntro>

    <v-card rounded="lg">
      <!-- 검색과 분류 필터는 별도 API 없이 Pinia 목업 목록을 즉시 필터링한다. -->
      <v-card-text class="pb-2">
        <v-row align="center">
          <v-col cols="12" sm>
            <v-text-field
              v-model="searchQuery"
              clearable
              hide-details
              label="제목, 내용, 작성자 검색"
              prepend-inner-icon="mdi-magnify"
              variant="outlined"
            />
          </v-col>
          <v-col cols="12" sm="4" md="3">
            <v-select
              v-model="selectedCategory"
              :items="categoryOptions"
              hide-details
              label="카테고리"
              variant="outlined"
            />
          </v-col>
        </v-row>
      </v-card-text>

      <!-- 데스크톱 표와 작은 화면 가로 스크롤을 함께 지원하는 게시글 목록 -->
      <div v-if="visiblePosts.length" class="board-table-wrap">
        <v-table class="board-table" hover>
          <thead>
            <tr>
              <th class="text-left">게시글</th>
              <th class="text-left">카테고리</th>
              <th class="text-left">작성자</th>
              <th class="text-left">등록일</th>
              <th class="text-right">조회</th>
              <th class="text-center">관리</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="post in visiblePosts"
              :key="post.id"
              class="board-row"
              tabindex="0"
              @click="openDetails(post)"
              @keydown.enter="openDetails(post)"
            >
              <td class="post-title-cell font-weight-medium">{{ post.title }}</td>
              <td>
                <v-chip
                  :color="post.category === '공지' ? 'primary' : 'default'"
                  size="small"
                  variant="tonal"
                >
                  {{ post.category }}
                </v-chip>
              </td>
              <td>{{ post.author }}</td>
              <td class="text-medium-emphasis">{{ formatDate(post.createdAt) }}</td>
              <td class="text-right text-medium-emphasis">{{ post.views }}</td>
              <td>
                <div class="d-flex justify-center">
                  <v-btn
                    aria-label="게시글 상세 보기"
                    icon="mdi-eye-outline"
                    size="small"
                    title="상세 보기"
                    variant="text"
                    @click.stop="openDetails(post)"
                  />
                  <v-btn
                    aria-label="게시글 수정"
                    icon="mdi-pencil-outline"
                    size="small"
                    title="수정"
                    variant="text"
                    @click.stop="openEdit(post)"
                  />
                  <v-btn
                    aria-label="게시글 삭제"
                    color="error"
                    icon="mdi-delete-outline"
                    size="small"
                    title="삭제"
                    variant="text"
                    @click.stop="requestDelete(post)"
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </v-table>
      </div>

      <!-- 목록이 비었을 때 검색 초기화 또는 첫 글 작성을 안내한다. -->
      <EmptyState
        v-else
        :description="
          board.totalCount
            ? '검색어를 바꾸거나 필터를 초기화해 보세요.'
            : '첫 게시글을 작성해 커뮤니티를 시작해 보세요.'
        "
        :title="board.totalCount ? '검색 결과가 없습니다' : '아직 게시글이 없습니다'"
      >
        <v-btn v-if="board.totalCount" variant="tonal" @click="clearFilters"> 검색 초기화 </v-btn>
        <v-btn v-else color="primary" @click="openCreate">첫 게시글 작성</v-btn>
      </EmptyState>

      <v-divider />
      <div class="d-flex flex-column flex-sm-row align-center justify-space-between ga-2 px-4 py-3">
        <p class="text-caption text-medium-emphasis">
          검색 결과 {{ filteredPosts.length }}건 · {{ currentPage }} / {{ pageCount }} 페이지
        </p>
        <!-- 현재 검색 결과 수에 맞춰 페이지 이동 컨트롤을 표시한다. -->
        <v-pagination
          v-if="filteredPosts.length > pageSize"
          v-model="currentPage"
          :length="pageCount"
          :total-visible="5"
          density="comfortable"
          rounded="circle"
        />
      </div>
    </v-card>

    <!-- 삭제는 별도 페이지 이동 없이 공통 확인창에서 최종 승인 후 처리한다. -->
    <ConfirmDialog
      v-model="isDeleteDialogOpen"
      confirm-label="삭제"
      message="삭제한 게시글은 복구할 수 없습니다. 계속하시겠어요?"
      title="게시글 삭제"
      @confirm="deletePost"
    />

    <!-- 생성·수정·삭제 및 오류 결과를 일관된 위치에서 알린다. -->
    <v-snackbar v-model="feedbackVisible" :color="feedbackColor" timeout="3000">
      {{ feedbackMessage }}
    </v-snackbar>
  </v-container>
</template>

<style scoped>
.board-page {
  max-width: 1120px;
}

.board-table-wrap {
  overflow-x: auto;
}

.board-table {
  min-width: 780px;
}

.board-row {
  cursor: pointer;
}

.board-row:focus-visible {
  outline: 2px solid rgb(var(--v-theme-primary));
  outline-offset: -2px;
}

.post-title-cell {
  max-width: 320px;
}
</style>
