<script setup>
import { computed, ref } from 'vue'
import ListWorkflowActions from '../components/ListWorkflowActions.vue'
import ListWorkflowLearningGuide from '../components/ListWorkflowLearningGuide.vue'
import ListWorkflowSearchBar from '../components/ListWorkflowSearchBar.vue'
import ListWorkflowStepNav from '../components/ListWorkflowStepNav.vue'
import requestRecords from '../data/listWorkflowRecords.js'

defineOptions({ name: 'ListWorkflowStep2View' })

const searchQuery = ref('')
const ownerFilter = ref('')
const periodFilter = ref('all')

// 2단계의 핵심: 검색 입력과 공통 액션에서 받은 필터를 계산 결과에 반영한다.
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
    const matchesQuery = !query || searchableText.includes(query)
    const matchesOwner = !ownerFilter.value || record.owner === ownerFilter.value
    const matchesPeriod = !cutoff || record.requestedAt.slice(0, 10) >= cutoff
    return matchesQuery && matchesOwner && matchesPeriod
  })
})
</script>

<template>
  <v-container class="workflow-page py-8 py-md-12">
    <ListWorkflowStepNav :current-step="2" />

    <header class="workflow-page__header">
      <div>
        <p class="workflow-eyebrow text-overline text-primary font-weight-bold">
          LIST SCREEN · STEP 02
        </p>
        <h1 class="text-h4 text-md-h3 font-weight-bold">업무 요청 관리</h1>
        <p class="text-body-1 text-medium-emphasis mt-2">
          검색 조건을 연결하고, 많은 행을 담을 수 있도록 테이블 영역에 세로 스크롤을 적용합니다.
        </p>
      </div>
      <ListWorkflowActions
        @owner-change="ownerFilter = $event"
        @period-change="periodFilter = $event"
      />
    </header>

    <v-card class="workflow-card" rounded="xl">
      <ListWorkflowSearchBar v-model="searchQuery" :result-count="filteredRecords.length" />

      <!-- 헤더와 행을 같은 스크롤 흐름에 두어 sticky 헤더와 목록이 겹치지 않게 한다. -->
      <v-table class="records-table" height="420">
        <caption class="table-caption">
          업무 요청 번호, 사용자, 제목, 부서, 요청 일시, 담당자와 상태
        </caption>
        <thead>
          <tr>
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
          <tr v-for="record in filteredRecords" :key="record.id">
            <th class="text-primary font-weight-medium" scope="row">{{ record.requestNo }}</th>
            <td>{{ record.user }}</td>
            <td>
              <span class="record-title" :title="record.title">{{ record.title }}</span>
            </td>
            <td>{{ record.department }}</td>
            <td>{{ record.requestedAt }}</td>
            <td>{{ record.owner }}</td>
            <td>
              <v-chip size="small" variant="tonal">{{ record.status }}</v-chip>
            </td>
          </tr>
          <tr v-if="filteredRecords.length === 0">
            <td class="table-empty" colspan="7">
              <span role="status">검색 조건에 맞는 요청이 없습니다.</span>
            </td>
          </tr>
        </tbody>
      </v-table>

      <v-card-text class="text-caption text-medium-emphasis">
        검색 결과 {{ filteredRecords.length }}건 · 이 단계에서는 전체 결과를 스크롤해 살펴봅니다.
      </v-card-text>
    </v-card>

    <div class="workflow-next">
      <span class="text-body-2 text-medium-emphasis">다음: 행 선택과 페이지네이션, 하단 작업</span>
      <v-btn color="primary" rounded="lg" to="/examples/list-workflow/step-3">
        3단계로 이동
        <v-icon end icon="mdi-arrow-right" />
      </v-btn>
    </div>

    <ListWorkflowLearningGuide :step="2" />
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

.records-table :deep(th),
.records-table :deep(td) {
  min-width: 120px;
  white-space: nowrap;
}

.records-table :deep(th:nth-child(3)),
.records-table :deep(td:nth-child(3)) {
  min-width: 260px;
  white-space: nowrap;
}

.record-title {
  display: block;
  max-width: 260px;
  overflow: hidden;
  text-overflow: ellipsis;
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
  .workflow-next {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
