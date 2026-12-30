export const BOARD_CATEGORY_MAP = {
  ALL: '전체',
  AA: 'A분류',
  BB: 'B분류',
  CC: 'C분류',
  DD: 'D분류',
};

export const BOARD_MOCK_DATA = [
  {
    id: 1,
    no: 12,
    category: 'AA',
    title: 'A분류 운영 가이드라인 업데이트',
    files: [{ name: 'guide_v2.pdf', url: '/files/guide_v2.pdf' }],
    downloads: 148,
    createdAt: '2026-12-28',
  },
  {
    id: 2,
    no: 11,
    category: 'BB',
    title: 'B분류 시스템 점검 일정 안내',
    files: [],
    downloads: 0,
    createdAt: '2026-12-26',
  },
  {
    id: 3,
    no: 10,
    category: 'CC',
    title: 'C분류 분기별 리포트 및 템플릿',
    files: [
      { name: 'report_q4.xlsx', url: '/files/report_q4.xlsx' },
      { name: 'template.pptx', url: '/files/template.pptx' },
    ],
    downloads: 312,
    createdAt: '2026-12-24',
  },
  {
    id: 4,
    no: 9,
    category: 'DD',
    title: 'D분류 접근성 체크리스트 배포',
    files: [{ name: 'a11y_checklist.pdf', url: '/files/a11y_checklist.pdf' }],
    downloads: 89,
    createdAt: '2026-12-21',
  },
  {
    id: 5,
    no: 8,
    category: 'AA',
    title: 'A분류 UI 컴포넌트 변경 이력',
    files: [
      { name: 'changelog.pdf', url: '/files/changelog.pdf' },
      { name: 'tokens.json', url: '/files/tokens.json' },
      { name: 'preview.zip', url: '/files/preview.zip' },
    ],
    downloads: 205,
    createdAt: '2026-12-18',
  },
  {
    id: 6,
    no: 7,
    category: 'BB',
    title: 'B분류 교육 자료 모음',
    files: [{ name: 'training.pdf', url: '/files/training.pdf' }],
    downloads: 64,
    createdAt: '2026-12-15',
  },
];




<script setup>
import { ref, computed, watch } from 'vue';
import { useRouter } from 'vue-router';
import { BOARD_MOCK_DATA, BOARD_CATEGORY_MAP } from '../mock/boardMock';

const router = useRouter();

// 탭 선택 상태 (기본: ALL)
const activeTab = ref('ALL');

// 더미데이터 반응성 래핑
const boardList = ref(Array.isArray(BOARD_MOCK_DATA) ? BOARD_MOCK_DATA : []);

// 페이지네이션 상태
const currentPage = ref(1);
const itemsPerPage = 5;

// 탭에 따른 필터링 목록
const filteredList = computed(() => {
  if (activeTab.value === 'ALL') {
    return boardList.value;
  }
  return boardList.value.filter((item) => item.category === activeTab.value);
});

// 총 페이지 수
const totalPages = computed(() => {
  return Math.max(1, Math.ceil(filteredList.value.length / itemsPerPage));
});

// 현재 페이지에 노출할 행
const pagedList = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return filteredList.value.slice(start, end);
});

// 탭 변경 시 1페이지로 초기화
watch(activeTab, () => {
  currentPage.value = 1;
});

// 제목 클릭 시 상세 페이지 이동
const goDetail = (id) => {
  router.push({ name: 'BoardDetail', params: { id } });
  // 라우터 name 미설정 시: router.push(`/pub/board/${id}`)
};

// 다운로드 핸들러 (퍼블리싱용 카운트 증가 예시)
const handleDownload = (item) => {
  if (!item.files?.length) return;
  item.downloads += 1;
};
</script>

<template>
  <section class="board-page">
    <!-- 분류 탭 -->
    <v-tabs v-model="activeTab" class="board-tabs" color="primary">
      <v-tab value="ALL">전체</v-tab>
      <v-tab value="AA">A분류</v-tab>
      <v-tab value="BB">B분류</v-tab>
      <v-tab value="CC">C분류</v-tab>
      <v-tab value="DD">D분류</v-tab>
    </v-tabs>

    <!-- 테이블 목록 -->
    <div class="board-table-wrap">
      <v-table class="board-table">
        <thead>
          <tr>
            <th class="col-no">번호</th>
            <th class="col-category">분류</th>
            <th class="col-title">제목</th>
            <th class="col-files">자료</th>
            <th class="col-downloads">다운로드</th>
            <th class="col-date">등록일</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in pagedList" :key="item.id">
            <td class="col-no">{{ item.no }}</td>
            <td class="col-category">
              {{ BOARD_CATEGORY_MAP[item.category] ?? item.category }}
            </td>
            <td class="col-title">
              <button
                type="button"
                class="board-title-btn"
                @click="goDetail(item.id)"
              >
                {{ item.title }}
              </button>
            </td>
            <td class="col-files">
              <span v-if="item.files?.length" class="file-badge">
                <v-icon icon="mdi-paperclip" size="16" aria-hidden="true" />
                <span>{{ item.files.length }}</span>
              </span>
              <span v-else class="is-empty">-</span>
            </td>
            <td class="col-downloads">
              <button
                type="button"
                class="download-btn"
                :disabled="!item.files?.length"
                @click="handleDownload(item)"
              >
                <v-icon icon="mdi-download" size="16" aria-hidden="true" />
                <span>{{ item.downloads }}</span>
              </button>
            </td>
            <td class="col-date">{{ item.createdAt }}</td>
          </tr>

          <tr v-if="pagedList.length === 0">
            <td colspan="6" class="board-empty">등록된 게시물이 없습니다.</td>
          </tr>
        </tbody>
      </v-table>
    </div>

    <!-- 페이지네이션 -->
    <div class="board-pagination">
      <v-pagination
        v-model="currentPage"
        :length="totalPages"
        :total-visible="5"
        density="comfortable"
      />
    </div>
  </section>
</template>

<style scoped>
.board-tabs {
  border-bottom: 1px solid #e0e0e0;
}

.board-table-wrap {
  overflow-x: auto;
}

.board-table th,
.board-table td {
  white-space: nowrap;
  vertical-align: middle;
}

.col-no,
.col-category,
.col-files,
.col-downloads,
.col-date {
  text-align: center;
}

.col-title {
  text-align: left;
  width: 100%;
}

.board-title-btn {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.board-title-btn:hover {
  text-decoration: underline;
}

.file-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.download-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border: 1px solid #d0d7de;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
}

.download-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.is-empty {
  color: #9e9e9e;
}

.board-empty {
  padding: 32px 16px;
  text-align: center;
  color: #757575;
}

.board-pagination {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}
</style>
