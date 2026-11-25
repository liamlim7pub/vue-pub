<script setup>
import { computed, ref, watch } from 'vue'

defineOptions({ name: 'PracticalPatternsView' })

const activeTab = ref('overview')
const searchQuery = ref('')
const statusFilter = ref('전체')
const currentPage = ref(1)
const pageSize = 4
const selectedTask = ref(null)
const isDetailOpen = ref(false)
const isConfirmOpen = ref(false)
const isSnackbarVisible = ref(false)
const statusMessage = ref('')
const dialogTrigger = ref(null)
const taskHeading = ref(null)

const tabs = [
  { title: '개요', value: 'overview', icon: 'mdi-view-dashboard-outline' },
  { title: '작업 목록', value: 'tasks', icon: 'mdi-format-list-checks' },
  { title: '활동 기록', value: 'activity', icon: 'mdi-history' },
]

const tasks = ref([
  { id: 1, title: '검색 화면 접근성 확인', owner: '민지', status: '진행 중', priority: '높음' },
  { id: 2, title: '모바일 카드 레이아웃 정리', owner: '도윤', status: '대기', priority: '보통' },
  { id: 3, title: '테이블 필터 동작 구현', owner: '서연', status: '완료', priority: '보통' },
  { id: 4, title: '폼 오류 안내 문구 검토', owner: '하늘', status: '진행 중', priority: '높음' },
  { id: 5, title: '상세 다이얼로그 키보드 점검', owner: '지훈', status: '대기', priority: '낮음' },
  { id: 6, title: '토스트 알림 스타일 개선', owner: '민지', status: '완료', priority: '낮음' },
  { id: 7, title: '버튼 이름 일관성 점검', owner: '도윤', status: '진행 중', priority: '보통' },
])

const activityItems = [
  { id: 1, title: '검색 화면 접근성 확인', detail: '민지가 작업을 시작했습니다.', time: '10분 전' },
  {
    id: 2,
    title: '테이블 필터 동작 구현',
    detail: '서연이 작업을 완료했습니다.',
    time: '1시간 전',
  },
  {
    id: 3,
    title: '모바일 카드 레이아웃 정리',
    detail: '작업이 새로 등록되었습니다.',
    time: '오늘',
  },
]

const statusOptions = ['전체', '대기', '진행 중', '완료', '보관됨']

const filteredTasks = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase('ko-KR')

  return tasks.value.filter((task) => {
    const matchesQuery =
      !query ||
      `${task.title} ${task.owner} ${task.status}`.toLocaleLowerCase('ko-KR').includes(query)
    const matchesStatus = statusFilter.value === '전체' || task.status === statusFilter.value
    return matchesQuery && matchesStatus
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredTasks.value.length / pageSize)))
const visibleTasks = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredTasks.value.slice(start, start + pageSize)
})
const completedCount = computed(() => tasks.value.filter((task) => task.status === '완료').length)
const inProgressCount = computed(
  () => tasks.value.filter((task) => task.status === '진행 중').length,
)

watch([searchQuery, statusFilter], () => {
  // 검색 조건이 바뀌면 이전 페이지 번호가 범위를 벗어날 수 있으므로 첫 페이지부터 다시 보여준다.
  currentPage.value = 1
})

function openTask(task, triggerElement) {
  selectedTask.value = task
  dialogTrigger.value = triggerElement
  isDetailOpen.value = true
}

function requestArchive(task, triggerElement) {
  selectedTask.value = task
  dialogTrigger.value = triggerElement
  isConfirmOpen.value = true
}

function restoreDialogFocus() {
  const trigger = dialogTrigger.value
  dialogTrigger.value = null

  // 필터 변경으로 원래 버튼이 사라진 경우에는 작업 목록 제목으로 포커스를 복귀한다.
  if (trigger?.isConnected) trigger.focus({ preventScroll: true })
  else taskHeading.value?.focus({ preventScroll: true })
}

function resetFilters() {
  searchQuery.value = ''
  statusFilter.value = '전체'
}

function createTask() {
  const nextId = Math.max(...tasks.value.map((task) => task.id)) + 1
  tasks.value.unshift({
    id: nextId,
    title: '새 작업',
    owner: '미지정',
    status: '대기',
    priority: '보통',
  })
  statusMessage.value = '새 작업을 목록에 추가했습니다.'
  isSnackbarVisible.value = true
  activeTab.value = 'tasks'
  resetFilters()
}

function announceActivity() {
  statusMessage.value = '새 활동 알림을 확인했습니다.'
  isSnackbarVisible.value = true
}

function confirmArchive() {
  if (!selectedTask.value) return

  const task = tasks.value.find((item) => item.id === selectedTask.value.id)
  if (!task) return

  task.status = '보관됨'
  statusMessage.value = `${task.title} 작업을 보관했습니다.`
  isConfirmOpen.value = false
  isSnackbarVisible.value = true
}

function statusColor(status) {
  return (
    {
      '진행 중': 'primary',
      대기: 'warning',
      완료: 'success',
      보관됨: 'secondary',
    }[status] ?? 'default'
  )
}

function statusIcon(status) {
  return (
    {
      '진행 중': 'mdi-progress-clock',
      대기: 'mdi-clock-outline',
      완료: 'mdi-check-circle-outline',
      보관됨: 'mdi-archive-outline',
    }[status] ?? 'mdi-circle-outline'
  )
}
</script>

<template>
  <v-container class="patterns-page py-8 py-md-12">
    <header class="patterns-page__header">
      <p class="text-overline text-primary font-weight-bold">PRACTICAL UI PATTERNS</p>
      <h1 class="text-h3 font-weight-bold">실무 화면 패턴 모음</h1>
      <p class="text-body-1 text-medium-emphasis mt-4">
        탭 대시보드, 검색·필터·페이지네이션 목록, 상세보기와 확인 다이얼로그, 상태 피드백을 한
        화면에서 실습합니다. 각 패턴은 Vue 반응성과 접근성 상태를 연결합니다.
      </p>
    </header>

    <v-card class="patterns-card" rounded="xl">
      <v-tabs v-model="activeTab" aria-label="실무 화면 예제 탭" color="primary" show-arrows>
        <v-tab v-for="tab in tabs" :key="tab.value" :prepend-icon="tab.icon" :value="tab.value">
          {{ tab.title }}
        </v-tab>
      </v-tabs>
      <v-divider />

      <v-window v-model="activeTab">
        <v-window-item value="overview">
          <section aria-labelledby="overview-title" class="patterns-panel">
            <div class="patterns-panel__heading">
              <div>
                <h2 id="overview-title" class="text-h5 font-weight-bold">프로젝트 현황</h2>
                <p class="text-body-2 text-medium-emphasis mt-1">
                  요약 숫자와 다음 작업을 한눈에 파악합니다.
                </p>
              </div>
              <v-chip color="success" prepend-icon="mdi-circle" size="small" variant="tonal">
                운영 중
              </v-chip>
            </div>

            <v-row class="mb-2">
              <v-col cols="12" sm="4">
                <v-card class="metric-card" rounded="lg" variant="tonal">
                  <v-card-text>
                    <p class="text-body-2 text-medium-emphasis">전체 작업</p>
                    <p class="text-h4 font-weight-bold">{{ tasks.length }}</p>
                  </v-card-text>
                </v-card>
              </v-col>
              <v-col cols="12" sm="4">
                <v-card class="metric-card" color="primary" rounded="lg" variant="tonal">
                  <v-card-text>
                    <p class="text-body-2">진행 중</p>
                    <p class="text-h4 font-weight-bold">{{ inProgressCount }}</p>
                  </v-card-text>
                </v-card>
              </v-col>
              <v-col cols="12" sm="4">
                <v-card class="metric-card" color="success" rounded="lg" variant="tonal">
                  <v-card-text>
                    <p class="text-body-2">완료</p>
                    <p class="text-h4 font-weight-bold">{{ completedCount }}</p>
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>

            <div class="section-label">
              <h3 class="text-subtitle-1 font-weight-bold">우선 확인할 작업</h3>
              <v-btn variant="text" @click="activeTab = 'tasks'">작업 목록 보기</v-btn>
            </div>
            <v-list lines="two" rounded="lg">
              <v-list-item
                v-for="task in tasks.filter((item) => item.priority === '높음')"
                :key="task.id"
                :subtitle="`${task.owner} 담당 · ${task.status}`"
                :title="task.title"
                prepend-icon="mdi-flag"
              >
                <template #append>
                  <v-btn
                    :aria-label="`${task.title} 상세 보기`"
                    icon="mdi-chevron-right"
                    variant="text"
                    @click.stop="openTask(task, $event.currentTarget)"
                  />
                </template>
              </v-list-item>
            </v-list>
          </section>
        </v-window-item>

        <v-window-item value="tasks">
          <section aria-labelledby="tasks-title" class="patterns-panel">
            <div class="patterns-panel__heading">
              <div>
                <h2
                  id="tasks-title"
                  ref="taskHeading"
                  class="text-h5 font-weight-bold"
                  tabindex="-1"
                >
                  작업 목록
                </h2>
                <p class="text-body-2 text-medium-emphasis mt-1">
                  제목이나 담당자를 검색하고 상태를 필터링하세요.
                </p>
              </div>
              <v-btn color="primary" prepend-icon="mdi-plus" @click="createTask"> 새 작업 </v-btn>
            </div>

            <div class="task-filters">
              <v-text-field
                v-model="searchQuery"
                clearable
                density="comfortable"
                hide-details
                label="작업 제목 또는 담당자 검색"
                placeholder="작업명 또는 담당자"
                prepend-inner-icon="mdi-magnify"
                variant="outlined"
              />
              <v-select
                v-model="statusFilter"
                :items="statusOptions"
                density="comfortable"
                hide-details
                label="상태 필터"
                variant="outlined"
              />
            </div>

            <!-- 검색과 필터로 바뀌는 건수를 status로 알려 키보드·스크린리더 사용자도 변화를 알 수 있게 한다. -->
            <p class="result-count" role="status">
              {{ filteredTasks.length }}개 작업 중 {{ visibleTasks.length }}개 표시
            </p>

            <v-list v-if="visibleTasks.length" class="task-list" lines="two" rounded="lg">
              <v-list-item
                v-for="task in visibleTasks"
                :key="task.id"
                :subtitle="`${task.owner} 담당 · 우선순위 ${task.priority}`"
                :title="task.title"
              >
                <template #prepend>
                  <v-avatar :color="statusColor(task.status)" size="36" variant="tonal">
                    <v-icon :icon="statusIcon(task.status)" />
                  </v-avatar>
                </template>
                <template #append>
                  <div class="task-actions">
                    <v-chip :color="statusColor(task.status)" size="small" variant="tonal">
                      {{ task.status }}
                    </v-chip>
                    <v-btn
                      :aria-label="`${task.title} 상세 보기`"
                      icon="mdi-open-in-new"
                      size="small"
                      variant="text"
                      @click.stop="openTask(task, $event.currentTarget)"
                    />
                    <v-btn
                      :aria-label="`${task.title} 보관`"
                      color="secondary"
                      icon="mdi-archive-outline"
                      size="small"
                      variant="text"
                      @click.stop="requestArchive(task, $event.currentTarget)"
                    />
                  </div>
                </template>
              </v-list-item>
            </v-list>

            <v-card v-else class="empty-state" role="status" rounded="lg" variant="tonal">
              <v-icon icon="mdi-text-box-search-outline" size="36" />
              <h3 class="text-subtitle-1 font-weight-bold mt-2">조건에 맞는 작업이 없습니다</h3>
              <p class="text-body-2 text-medium-emphasis">
                검색어를 지우거나 상태 필터를 전체로 바꿔 보세요.
              </p>
              <v-btn class="mt-3" variant="text" @click="resetFilters"> 필터 초기화 </v-btn>
            </v-card>

            <nav v-if="filteredTasks.length" aria-label="작업 목록 페이지 이동" class="pagination">
              <span class="text-body-2 text-medium-emphasis">
                {{ currentPage }} / {{ totalPages }} 페이지
              </span>
              <div class="d-flex ga-2">
                <v-btn
                  aria-label="이전 페이지"
                  :disabled="currentPage === 1"
                  icon="mdi-chevron-left"
                  variant="tonal"
                  @click="currentPage--"
                />
                <v-btn
                  aria-label="다음 페이지"
                  :disabled="currentPage === totalPages"
                  icon="mdi-chevron-right"
                  variant="tonal"
                  @click="currentPage++"
                />
              </div>
            </nav>
          </section>
        </v-window-item>

        <v-window-item value="activity">
          <section aria-labelledby="activity-title" class="patterns-panel">
            <div class="patterns-panel__heading">
              <div>
                <h2 id="activity-title" class="text-h5 font-weight-bold">최근 활동</h2>
                <p class="text-body-2 text-medium-emphasis mt-1">
                  시간순으로 업데이트 이력을 확인합니다.
                </p>
              </div>
              <v-btn prepend-icon="mdi-bell-outline" variant="tonal" @click="announceActivity">
                알림 확인
              </v-btn>
            </div>
            <v-timeline align="start" density="comfortable" side="start">
              <v-timeline-item
                v-for="activity in activityItems"
                :key="activity.id"
                dot-color="primary"
                icon="mdi-check"
                size="small"
              >
                <template #opposite>
                  <span class="text-caption text-medium-emphasis">{{ activity.time }}</span>
                </template>
                <v-card rounded="lg" variant="tonal">
                  <v-card-title class="text-subtitle-1">{{ activity.title }}</v-card-title>
                  <v-card-text>{{ activity.detail }}</v-card-text>
                </v-card>
              </v-timeline-item>
            </v-timeline>
          </section>
        </v-window-item>
      </v-window>
    </v-card>

    <!-- 상세 다이얼로그는 이름을 제목에 연결해 접근성 트리에서 목적을 전달한다. -->
    <v-dialog
      v-model="isDetailOpen"
      max-width="520"
      aria-labelledby="task-detail-title"
      @after-leave="restoreDialogFocus"
    >
      <v-card v-if="selectedTask" rounded="xl">
        <v-card-text class="pa-6">
          <p class="text-overline text-primary">TASK DETAIL</p>
          <h2 id="task-detail-title" class="text-h5 font-weight-bold">{{ selectedTask.title }}</h2>
          <p class="mt-4">담당자: {{ selectedTask.owner }}</p>
          <p>상태: {{ selectedTask.status }}</p>
          <p>우선순위: {{ selectedTask.priority }}</p>
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn variant="text" @click="isDetailOpen = false">닫기</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- 되돌리기 어려운 동작은 실행 전에 작업 이름과 의도를 재확인한다. -->
    <v-dialog
      v-model="isConfirmOpen"
      max-width="440"
      aria-labelledby="archive-dialog-title"
      @after-leave="restoreDialogFocus"
    >
      <v-card rounded="xl">
        <v-card-text class="pa-6">
          <h2 id="archive-dialog-title" class="text-h6 font-weight-bold">작업을 보관할까요?</h2>
          <p class="mt-3 text-body-2 text-medium-emphasis">
            "{{ selectedTask?.title }}" 작업을 보관합니다. 이 예제에서는 상태만 변경됩니다.
          </p>
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn variant="text" @click="isConfirmOpen = false">취소</v-btn>
          <v-btn color="primary" @click="confirmArchive">보관하기</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Vuetify 스낵바가 polite live region으로 상태 메시지를 안내한다. -->
    <v-snackbar v-model="isSnackbarVisible" :timeout="3500" color="surface-variant">
      {{ statusMessage }}
      <template #actions>
        <v-btn
          aria-label="알림 닫기"
          icon="mdi-close"
          variant="text"
          @click="isSnackbarVisible = false"
        />
      </template>
    </v-snackbar>
  </v-container>
</template>

<style scoped>
.patterns-page {
  max-width: 1120px;
}

.patterns-page__header {
  max-width: 820px;
  margin-bottom: 28px;
}

.patterns-page__header h1 {
  letter-spacing: -0.035em;
}

.patterns-card {
  overflow: hidden;
  border: 1px solid rgb(var(--v-theme-on-surface), 0.1);
}

.patterns-panel {
  min-height: 430px;
  padding: clamp(18px, 4vw, 32px);
}

.patterns-panel__heading,
.section-label,
.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.patterns-panel__heading {
  margin-bottom: 24px;
}

.section-label {
  margin: 20px 0 8px;
}

.metric-card {
  height: 100%;
}

.task-filters {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(180px, 240px);
  gap: 16px;
}

.result-count {
  margin: 16px 0 8px;
  color: rgb(var(--v-theme-on-surface), 0.68);
  font-size: 0.875rem;
}

.task-list {
  border: 1px solid rgb(var(--v-theme-on-surface), 0.1);
}

.task-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.empty-state {
  display: grid;
  justify-items: center;
  padding: 32px 16px;
  text-align: center;
}

.pagination {
  padding-top: 20px;
}

@media (max-width: 600px) {
  .patterns-panel__heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .task-filters {
    grid-template-columns: 1fr;
  }

  .task-actions {
    flex-wrap: wrap;
    justify-content: flex-end;
  }
}
</style>
