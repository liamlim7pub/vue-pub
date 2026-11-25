<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import ListWorkflowActions from '../components/ListWorkflowActions.vue'
import ListWorkflowDetailDialog from '../components/ListWorkflowDetailDialog.vue'
import ListWorkflowLearningGuide from '../components/ListWorkflowLearningGuide.vue'
import ListWorkflowSearchBar from '../components/ListWorkflowSearchBar.vue'
import ListWorkflowStepNav from '../components/ListWorkflowStepNav.vue'
import requestRecords from '../data/listWorkflowRecords.js'

defineOptions({ name: 'ListWorkflowStep4View' })

// 페이지네이션이 있어도 표 안에 세로 스크롤이 생기도록 페이지 크기를 정한다.
const pageSize = 10
const searchQuery = ref('')
const ownerFilter = ref('')
const periodFilter = ref('all')
const selectedIds = ref([])
const page = ref(1)
const activeRecordId = ref(null)
const selectedRecord = ref(null)
const detailTrigger = ref(null)
const isDetailDialogOpen = ref(false)
const isSnackbarVisible = ref(false)
const notification = ref('')

const filteredRecords = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase('ko-KR')
  const days = periodFilter.value === 'week' ? 7 : periodFilter.value === 'month' ? 30 : null
  const cutoffDate = days ? new Date(Date.now() - days * 24 * 60 * 60 * 1000) : null
  const cutoff = cutoffDate
    ? `${cutoffDate.getFullYear()}-${String(cutoffDate.getMonth() + 1).padStart(2, '0')}-${String(cutoffDate.getDate()).padStart(2, '0')}`
    : null

  return requestRecords.filter((record) => {
    const searchableText = [
      record.requestNo,
      record.user,
      record.title,
      record.department,
      record.owner,
      record.status,
    ]
      .join(' ')
      .toLocaleLowerCase('ko-KR')
    return (
      (!query || searchableText.includes(query)) &&
      (!ownerFilter.value || record.owner === ownerFilter.value) &&
      (!cutoff || record.requestedAt.slice(0, 10) >= cutoff)
    )
  })
})

const pageCount = computed(() => Math.max(1, Math.ceil(filteredRecords.value.length / pageSize)))
const visibleRecords = computed(() => {
  const start = (page.value - 1) * pageSize
  return filteredRecords.value.slice(start, start + pageSize)
})
const allVisibleSelected = computed(
  () =>
    visibleRecords.value.length > 0 &&
    visibleRecords.value.every((record) => selectedIds.value.includes(record.id)),
)
const someVisibleSelected = computed(
  () =>
    !allVisibleSelected.value &&
    visibleRecords.value.some((record) => selectedIds.value.includes(record.id)),
)

// 검색 조건이 바뀌면 페이지와 선택을 초기화해 현재 보이지 않는 행의 작업을 방지한다.
watch([searchQuery, ownerFilter, periodFilter], () => {
  page.value = 1
  selectedIds.value = []
})

function toggleRecord(id) {
  selectedIds.value = selectedIds.value.includes(id)
    ? selectedIds.value.filter((selectedId) => selectedId !== id)
    : [...selectedIds.value, id]
}

// 전체 선택은 현재 페이지 기준이며, 일부만 선택된 경우 체크박스가 혼합 상태를 표시한다.
function toggleVisibleRecords() {
  if (allVisibleSelected.value) {
    const visibleIds = visibleRecords.value.map((record) => record.id)
    selectedIds.value = selectedIds.value.filter((id) => !visibleIds.includes(id))
    return
  }

  selectedIds.value = [
    ...new Set([...selectedIds.value, ...visibleRecords.value.map((record) => record.id)]),
  ]
}

function openDetails(record, event) {
  selectedRecord.value = record
  activeRecordId.value = record.id
  // 행의 어느 셀에서 열어도 키보드로 조작 가능한 상세 버튼으로 포커스를 돌려준다.
  const row = event.currentTarget.closest('tr')
  detailTrigger.value = row?.querySelector('.detail-link') ?? event.currentTarget
  isDetailDialogOpen.value = true
}

async function restoreDetailFocus() {
  await nextTick()
  // 다이얼로그 전환이 끝난 뒤 원래 행의 상세 버튼으로 복귀한다.
  if (detailTrigger.value?.isConnected) {
    detailTrigger.value.focus()
  }
}

function showBulkActionNotice() {
  notification.value = `${selectedIds.value.length}개 요청을 선택했습니다. 실제 데이터는 변경하지 않는 예제입니다.`
  isSnackbarVisible.value = true
}
</script>

<template>
  <v-container class="workflow-page py-8 py-md-12">
    <ListWorkflowStepNav :current-step="4" />

    <header class="workflow-page__header">
      <div>
        <p class="workflow-eyebrow text-overline text-primary font-weight-bold">
          LIST SCREEN · STEP 04
        </p>
        <h1 class="text-h4 text-md-h3 font-weight-bold">업무 요청 관리</h1>
        <p class="text-body-1 text-medium-emphasis mt-2">
          필터, 선택·페이지 이동, 상단 레이어, 행 상세 다이얼로그를 연결한 완성 화면입니다.
        </p>
      </div>
      <ListWorkflowActions
        @owner-change="ownerFilter = $event"
        @period-change="periodFilter = $event"
      />
    </header>

    <v-card class="workflow-card" rounded="xl">
      <ListWorkflowSearchBar v-model="searchQuery" :result-count="filteredRecords.length">
        <!-- 슬롯으로 완성 단계에만 담당자 필터 상태를 검색 요약에 함께 보여준다. -->
        <template #summary>
          <v-chip color="primary" prepend-icon="mdi-filter-variant" variant="tonal">
            {{ filteredRecords.length }}건
          </v-chip>
          <span class="text-caption text-medium-emphasis">
            담당자: {{ ownerFilter || '전체' }}
          </span>
        </template>
      </ListWorkflowSearchBar>

      <!-- 페이지당 10건을 420px 고정 스크롤 영역에 보여 페이지 이동과 스크롤을 함께 제공한다. -->
      <v-table class="records-table" height="420">
        <caption class="table-caption">
          업무 요청 목록. 행 또는 상세 보기 버튼을 선택하면 요청 상세 정보를 확인할 수 있습니다.
        </caption>
        <thead>
          <tr>
            <th class="selection-cell" scope="col">
              <input
                :aria-label="
                  allVisibleSelected ? '현재 페이지 선택 해제' : '현재 페이지 요청 모두 선택'
                "
                :checked="allVisibleSelected"
                class="selection-checkbox"
                :indeterminate="someVisibleSelected"
                type="checkbox"
                @change="toggleVisibleRecords"
              />
            </th>
            <th scope="col">요청 번호</th>
            <th scope="col">사용자</th>
            <th scope="col">제목</th>
            <th scope="col">부서</th>
            <th scope="col">요청 일시</th>
            <th scope="col">담당자</th>
            <th scope="col">상태</th>
          </tr>
        </thead>
        <tbody>
          <!-- 행은 클릭 가능하고, 키보드 조작은 제목 셀의 상세 보기 버튼으로 제공한다. -->
          <tr
            v-for="record in visibleRecords"
            :key="record.id"
            :class="{
              'record-row--selected': selectedIds.includes(record.id),
              'record-row--active': activeRecordId === record.id,
            }"
            @click="openDetails(record, $event)"
          >
            <td class="selection-cell" @click.stop>
              <input
                :aria-label="`${record.requestNo} 요청 선택`"
                :checked="selectedIds.includes(record.id)"
                class="selection-checkbox"
                type="checkbox"
                @change="toggleRecord(record.id)"
              />
            </td>
            <th class="text-primary font-weight-medium" scope="row">{{ record.requestNo }}</th>
            <td>{{ record.user }}</td>
            <td>
              <button
                :aria-label="`${record.title} 상세 보기`"
                class="detail-link"
                type="button"
                @click.stop="openDetails(record, $event)"
              >
                <span class="detail-link__text" :title="record.title">{{ record.title }}</span>
                <v-icon class="detail-link__icon" icon="mdi-open-in-new" size="16" />
              </button>
            </td>
            <td>{{ record.department }}</td>
            <td>{{ record.requestedAt }}</td>
            <td>{{ record.owner }}</td>
            <td>
              <v-chip size="small" variant="tonal">{{ record.status }}</v-chip>
            </td>
          </tr>
          <tr v-if="visibleRecords.length === 0">
            <td class="table-empty" colspan="8">
              <span role="status">검색 조건에 맞는 요청이 없습니다.</span>
            </td>
          </tr>
        </tbody>
      </v-table>

      <div class="table-scroll-note">
        <v-icon color="primary" icon="mdi-swap-vertical" size="18" />
        <span
          >현재 페이지 {{ visibleRecords.length }}건 · 목록은 표 안에서 세로로 스크롤할 수
          있습니다.</span
        >
      </div>

      <v-card-text class="pagination-area">
        <span class="text-body-2 text-medium-emphasis" aria-live="polite">
          {{ filteredRecords.length }}건 중 {{ selectedIds.length }}건 선택
        </span>
        <v-pagination
          v-model="page"
          :length="pageCount"
          aria-label="요청 목록 페이지 이동"
          rounded="circle"
          :total-visible="5"
        />
      </v-card-text>

      <v-divider />

      <v-card-text class="bulk-actions">
        <div>
          <p class="font-weight-bold">선택 항목 작업</p>
          <p class="text-caption text-medium-emphasis mt-1">
            선택된 요청을 대상으로 작업을 실행하는 영역입니다.
          </p>
        </div>
        <div class="bulk-actions__buttons">
          <v-btn
            :disabled="selectedIds.length === 0"
            prepend-icon="mdi-check-circle-outline"
            variant="outlined"
            @click="showBulkActionNotice"
          >
            상태 변경
          </v-btn>
          <v-btn
            :disabled="selectedIds.length === 0"
            color="primary"
            prepend-icon="mdi-account-switch-outline"
            @click="showBulkActionNotice"
          >
            담당자 지정
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <div class="workflow-next">
      <span class="text-body-2 text-medium-emphasis">4단계 화면으로 제작 과정을 마쳤습니다.</span>
      <v-btn rounded="lg" to="/examples/list-workflow/step-1" variant="outlined">
        처음부터 보기
        <v-icon end icon="mdi-refresh" />
      </v-btn>
    </div>

    <ListWorkflowLearningGuide :step="4" />

    <!-- 접근 가능한 상세 UI는 독립 컴포넌트로 두고, v-model/props/slot으로 조합한다. -->
    <ListWorkflowDetailDialog
      v-model="isDetailDialogOpen"
      :record="selectedRecord"
      @after-leave="restoreDetailFocus"
    >
      <template #actions="{ close }">
        <v-btn color="primary" rounded="lg" variant="flat" @click="close">닫기</v-btn>
      </template>
    </ListWorkflowDetailDialog>

    <v-snackbar v-model="isSnackbarVisible" :timeout="3500" color="surface-variant">
      {{ notification }}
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
.workflow-page {
  max-width: 1280px;
}

.workflow-page__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  padding: 28px;
  margin-bottom: 24px;
  border: 1px solid rgba(var(--v-theme-primary), 0.12);
  border-radius: 24px;
  background: rgb(var(--v-theme-surface));
  box-shadow: 0 16px 42px rgba(15, 23, 42, 0.07);
}

.workflow-page__header h1 {
  letter-spacing: -0.035em;
}

.workflow-eyebrow {
  display: block;
  margin: 0 0 10px;
}

.workflow-card {
  overflow: hidden;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.08);
  box-shadow: 0 16px 42px rgba(15, 23, 42, 0.065);
}

.pagination-area,
.bulk-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px;
}

.records-table :deep(th),
.records-table :deep(td) {
  min-width: 120px;
  white-space: nowrap;
}

.records-table :deep(th:nth-child(4)),
.records-table :deep(td:nth-child(4)) {
  min-width: 260px;
  white-space: nowrap;
}

.records-table :deep(thead th) {
  background: rgb(var(--v-theme-surface));
  font-weight: 700;
}

.records-table :deep(tbody tr:nth-child(even)) {
  background: rgba(var(--v-theme-on-surface), 0.018);
}

.records-table :deep(tbody tr:hover) {
  background: rgba(var(--v-theme-primary), 0.065);
}

.records-table :deep(tbody tr) {
  cursor: pointer;
}

.records-table :deep(.record-row--selected) {
  background: rgba(var(--v-theme-primary), 0.09);
}

.records-table :deep(.record-row--active) {
  box-shadow: inset 4px 0 rgb(var(--v-theme-primary));
}

.selection-cell {
  width: 52px;
  min-width: 52px !important;
  text-align: center;
}

.selection-checkbox {
  width: 18px;
  height: 18px;
  accent-color: rgb(var(--v-theme-primary));
  cursor: pointer;
}

.detail-link {
  display: inline-flex;
  align-items: center;
  max-width: 260px;
  min-width: 0;
  gap: 6px;
  padding: 0;
  border: 0;
  background: transparent;
  color: rgb(var(--v-theme-primary));
  font: inherit;
  font-weight: 600;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
  appearance: none;
}

.detail-link__text {
  display: block;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.detail-link__icon {
  flex: 0 0 auto;
}

.detail-link:focus-visible {
  border-radius: 2px;
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

.table-caption {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  clip-path: inset(50%);
}

.table-empty {
  height: 140px;
  text-align: center;
}

.table-scroll-note {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 24px 0;
  color: rgb(var(--v-theme-on-surface));
  font-size: 0.875rem;
}

.pagination-area {
  flex-wrap: wrap;
}

.pagination-area :deep(.v-pagination) {
  flex: 0 1 auto;
}

.bulk-actions__buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.workflow-next {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  margin-top: 20px;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.08);
  border-radius: 18px;
  background: rgb(var(--v-theme-surface));
}

@media (max-width: 860px) {
  .workflow-page__header {
    align-items: flex-start;
    flex-direction: column;
    padding: 22px;
  }
}

@media (max-width: 600px) {
  .bulk-actions {
    align-items: stretch;
    flex-direction: column;
    padding: 16px;
  }

  .workflow-next {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
