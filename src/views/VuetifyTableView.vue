<script setup>
import { computed, ref } from 'vue'

defineOptions({ name: 'VuetifyTableView' })

const searchQuery = ref('')
const members = [
  {
    id: 1,
    name: '김민지',
    role: '디자이너',
    team: '제품팀',
    status: '활성',
    joinedAt: '2026-03-12',
  },
  {
    id: 2,
    name: '이도윤',
    role: '프런트엔드 개발자',
    team: '제품팀',
    status: '활성',
    joinedAt: '2026-04-02',
  },
  {
    id: 3,
    name: '박서연',
    role: '프로젝트 매니저',
    team: '운영팀',
    status: '휴가',
    joinedAt: '2025-11-18',
  },
  {
    id: 4,
    name: '최지훈',
    role: '백엔드 개발자',
    team: '플랫폼팀',
    status: '활성',
    joinedAt: '2025-08-25',
  },
  {
    id: 5,
    name: '정하늘',
    role: '콘텐츠 기획자',
    team: '운영팀',
    status: '대기',
    joinedAt: '2026-01-09',
  },
]

// 검색 조건은 별도의 목업 목록에 적용해 원본 데이터를 변경하지 않는다.
const filteredMembers = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase('ko-KR')
  if (!query) return members

  return members.filter((member) =>
    `${member.name} ${member.role} ${member.team} ${member.status}`
      .toLocaleLowerCase('ko-KR')
      .includes(query),
  )
})
</script>

<template>
  <main class="table-page">
    <header class="table-page__header">
      <p class="table-page__eyebrow">VUETIFY COMPONENTS</p>
      <h1>테이블</h1>
      <p>목업 멤버 데이터를 검색하고 상태별로 확인하는 Vuetify 테이블 예제입니다.</p>
    </header>

    <v-card class="table-card" rounded="xl">
      <v-card-item class="table-card__toolbar">
        <template #title>팀 멤버</template>
        <template #subtitle>
          <!-- 검색 결과 개수가 바뀌면 스크린 리더에도 현재 건수를 알린다. -->
          <span aria-live="polite" role="status">총 {{ filteredMembers.length }}명</span>
        </template>
        <template #append>
          <!-- label은 입력 요소의 접근 가능한 이름으로 연결되어 placeholder에만 의존하지 않는다. -->
          <v-text-field
            v-model="searchQuery"
            class="table-search"
            clearable
            density="comfortable"
            hide-details
            label="멤버 검색"
            placeholder="이름, 직무, 팀 검색"
            prepend-inner-icon="mdi-magnify"
            variant="outlined"
          />
        </template>
      </v-card-item>

      <!-- v-table은 의미 있는 HTML 표를 유지하면서 Vuetify의 테마와 밀도를 적용한다. -->
      <v-table class="member-table" hover>
        <caption class="table-caption">
          이름, 직무, 팀, 상태와 합류일을 표시하는 팀 멤버 목록
        </caption>
        <thead>
          <tr>
            <th scope="col">이름</th>
            <th scope="col">직무</th>
            <th scope="col">팀</th>
            <th scope="col">상태</th>
            <th scope="col">합류일</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="member in filteredMembers" :key="member.id">
            <!-- 행의 대표값을 row header로 지정해 보조기기가 각 셀의 맥락을 읽게 한다. -->
            <th class="member-name" scope="row">{{ member.name }}</th>
            <td>{{ member.role }}</td>
            <td>{{ member.team }}</td>
            <td>
              <v-chip
                :color="member.status === '활성' ? 'success' : 'warning'"
                size="small"
                variant="tonal"
              >
                {{ member.status }}
              </v-chip>
            </td>
            <td class="text-medium-emphasis">{{ member.joinedAt }}</td>
          </tr>
          <tr v-if="filteredMembers.length === 0">
            <td class="table-empty" colspan="5">
              <span aria-live="polite" role="status">검색 결과가 없습니다.</span>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </main>
</template>

<style scoped>
.table-page {
  max-width: 1080px;
  margin: 0 auto;
  padding: 48px 24px;
}

.table-page__header {
  margin-bottom: 28px;
}

.table-page__eyebrow {
  color: #176b67;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.table-page__header h1 {
  margin: 0 0 10px;
  font-size: clamp(2rem, 5vw, 2.8rem);
}

.table-page__header > p:last-child {
  color: #64748b;
  line-height: 1.7;
}

.table-card {
  overflow: hidden;
  border: 1px solid #dce8e7;
}

.table-card__toolbar {
  gap: 20px;
  padding: 24px;
}

.table-search {
  width: min(320px, 42vw);
}

/* caption은 표의 목적을 보조기기에 제공하되 화면 레이아웃에는 영향을 주지 않는다. */
.table-page :deep(.table-caption) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* 표의 기본 래퍼를 가로 스크롤 가능하게 해 좁은 화면에서도 열을 읽을 수 있게 한다. */
.table-page :deep(.v-table__wrapper) {
  overflow-x: auto;
}

/* Vuetify가 렌더링한 헤더 셀만 scoped 범위 안에서 배경과 글자 스타일을 조정한다. */
.table-page :deep(.v-table thead th) {
  min-width: 120px;
  background: #f0f7f6;
  color: #315b58;
  font-size: 0.78rem;
  font-weight: 700;
  white-space: nowrap;
}

.table-page :deep(.v-table tbody td) {
  min-width: 120px;
  height: 64px;
}

.table-page :deep(.v-table tbody th.member-name) {
  min-width: 120px;
  height: 64px;
  color: #1e293b;
  font-weight: 700;
  text-align: left;
}

.table-empty {
  height: 120px !important;
  color: #64748b;
  text-align: center;
}

@media (max-width: 600px) {
  .table-card__toolbar {
    align-items: flex-start;
    flex-direction: column;
  }

  .table-search {
    width: 100%;
  }
}
</style>
