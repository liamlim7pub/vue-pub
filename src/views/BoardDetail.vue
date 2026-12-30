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
    author: '운영팀',
    views: 520,
    downloads: 148,
    createdAt: '2026-12-28',
    content:
      'A분류 운영 가이드라인이 v2로 업데이트되었습니다.\n컴포넌트 네이밍 및 접근성 검수 기준을 확인해 주세요.',
    files: [
      { id: 'f1', name: 'guide_v2.pdf', size: '2.4 MB', ext: 'PDF', url: '/files/guide_v2.pdf' },
    ],
  },
  {
    id: 2,
    no: 11,
    category: 'BB',
    title: 'B분류 시스템 점검 일정 안내',
    author: '인프라팀',
    views: 214,
    downloads: 0,
    createdAt: '2026-12-26',
    content: '주말 정기 점검 시간 동안 일부 조회 기능이 일시 중단될 수 있습니다.',
    files: [],
  },
  {
    id: 3,
    no: 10,
    category: 'CC',
    title: 'C분류 분기별 리포트 및 템플릿',
    author: '기획팀',
    views: 890,
    downloads: 312,
    createdAt: '2026-12-24',
    content: '4분기 결과 요약 시트와 발표용 템플릿입니다.',
    files: [
      { id: 'f2', name: 'report_q4.xlsx', size: '1.1 MB', ext: 'XLSX', url: '/files/report_q4.xlsx' },
      { id: 'f3', name: 'template.pptx', size: '5.8 MB', ext: 'PPTX', url: '/files/template.pptx' },
    ],
  },
];




<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { BOARD_MOCK_DATA, BOARD_CATEGORY_MAP } from '../mock/boardMock';

const route = useRoute();
const router = useRouter();

const boardList = ref(Array.isArray(BOARD_MOCK_DATA) ? BOARD_MOCK_DATA : []);

// 현재 라우트 id 기준 게시글 조회 (없으면 첫 번째 항목 폴백은 퍼블리싱 확인용)
const currentIndex = computed(() => {
  const targetId = Number(route.params.id);
  const idx = boardList.value.findIndex((item) => item.id === targetId);
  return idx >= 0 ? idx : 0;
});

const post = computed(() => boardList.value[currentIndex.value] ?? null);
const prevPost = computed(() =>
  currentIndex.value < boardList.value.length - 1
    ? boardList.value[currentIndex.value + 1]
    : null
);
const nextPost = computed(() =>
  currentIndex.value > 0 ? boardList.value[currentIndex.value - 1] : null
);

// 확장자별 아이콘 매핑 (일반 상수)
const FILE_ICON_MAP = {
  PDF: 'mdi-file-pdf-box',
  XLSX: 'mdi-file-excel-box',
  PPTX: 'mdi-file-powerpoint-box',
  ZIP: 'mdi-folder-zip',
};

const getFileIcon = (ext) => FILE_ICON_MAP[ext?.toUpperCase()] ?? 'mdi-file-document-outline';

// 개별 다운로드 (퍼블리싱용 카운트 증가)
const handleFileDownload = (file) => {
  if (!post.value || !file) return;
  post.value.downloads += 1;
  // 실제 연동 시: window.open(file.url, '_blank') 또는 다운로드 API 호출
};

// 전체 다운로드
const handleDownloadAll = () => {
  if (!post.value?.files?.length) return;
  post.value.downloads += post.value.files.length;
};

const goList = () => {
  router.push({ name: 'BoardList' });
  // 라우터 name 미설정 시: router.push('/pub/board')
};

const goDetail = (id) => {
  router.push({ name: 'BoardDetail', params: { id } });
};
</script>

<template>
  <section v-if="post" class="board-detail">
    <!-- 상단 헤더 -->
    <header class="detail-header">
      <div class="detail-meta-top">
        <v-chip size="small" color="primary" variant="tonal">
          {{ BOARD_CATEGORY_MAP[post.category] ?? post.category }}
        </v-chip>
        <span class="detail-no">No. {{ post.no }}</span>
      </div>

      <h1 class="detail-title">{{ post.title }}</h1>

      <dl class="detail-meta">
        <div class="meta-item">
          <dt>작성자</dt>
          <dd>{{ post.author ?? '관리자' }}</dd>
        </div>
        <div class="meta-item">
          <dt>등록일</dt>
          <dd>{{ post.createdAt }}</dd>
        </div>
        <div class="meta-item">
          <dt>조회수</dt>
          <dd>{{ post.views ?? 0 }}</dd>
        </div>
        <div class="meta-item">
          <dt>다운로드</dt>
          <dd>{{ post.downloads }}</dd>
        </div>
      </dl>
    </header>

    <!-- 본문 -->
    <div class="detail-body">
      <p class="detail-content">{{ post.content }}</p>
    </div>

    <!-- 첨부파일 목록 UI -->
    <section class="detail-files" aria-label="첨부파일 목록">
      <div class="files-header">
        <h2 class="files-title">
          <v-icon icon="mdi-paperclip" size="18" aria-hidden="true" />
          첨부파일
          <span class="files-count">{{ post.files?.length ?? 0 }}</span>
        </h2>

        <v-btn
          v-if="post.files?.length > 1"
          size="small"
          variant="outlined"
          prepend-icon="mdi-download-multiple"
          @click="handleDownloadAll"
        >
          전체 다운로드
        </v-btn>
      </div>

      <ul v-if="post.files?.length" class="file-list">
        <li v-for="file in post.files" :key="file.id ?? file.name" class="file-item">
          <div class="file-info">
            <v-icon :icon="getFileIcon(file.ext)" size="22" aria-hidden="true" />
            <span class="file-name">{{ file.name }}</span>
            <span v-if="file.size" class="file-size">({{ file.size }})</span>
          </div>

          <button
            type="button"
            class="file-download-btn"
            @click="handleFileDownload(file)"
          >
            <v-icon icon="mdi-download" size="16" aria-hidden="true" />
            <span>다운로드</span>
          </button>
        </li>
      </ul>

      <p v-else class="files-empty">등록된 첨부파일이 없습니다.</p>
    </section>

    <!-- 이전글 / 다음글 -->
    <nav class="detail-nav" aria-label="이전글 및 다음글">
      <div class="nav-row">
        <span class="nav-label">이전글</span>
        <button
          v-if="prevPost"
          type="button"
          class="nav-link"
          @click="goDetail(prevPost.id)"
        >
          {{ prevPost.title }}
        </button>
        <span v-else class="nav-empty">이전 글이 없습니다.</span>
      </div>

      <div class="nav-row">
        <span class="nav-label">다음글</span>
        <button
          v-if="nextPost"
          type="button"
          class="nav-link"
          @click="goDetail(nextPost.id)"
        >
          {{ nextPost.title }}
        </button>
        <span v-else class="nav-empty">다음 글이 없습니다.</span>
      </div>
    </nav>

    <!-- 하단 액션 -->
    <footer class="detail-actions">
      <v-btn variant="tonal" prepend-icon="mdi-format-list-bulleted" @click="goList">
        목록으로
      </v-btn>
    </footer>
  </section>

  <div v-else class="board-empty">
    게시글을 찾을 수 없습니다.
    <v-btn class="ml-3" size="small" @click="goList">목록으로</v-btn>
  </div>
</template>

<style scoped>
.board-detail {
  border-top: 2px solid #222;
}

.detail-header {
  padding: 20px 0 16px;
  border-bottom: 1px solid #e0e0e0;
}

.detail-meta-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.detail-no {
  font-size: 13px;
  color: #757575;
}

.detail-title {
  margin: 0 0 14px;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.4;
}

.detail-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 24px;
  margin: 0;
  font-size: 14px;
}

.meta-item {
  display: flex;
  gap: 6px;
}

.meta-item dt {
  color: #757575;
}

.meta-item dd {
  margin: 0;
  font-weight: 500;
}

.detail-body {
  min-height: 220px;
  padding: 28px 4px;
  border-bottom: 1px solid #e0e0e0;
}

.detail-content {
  margin: 0;
  white-space: pre-line;
  line-height: 1.75;
}

.detail-files {
  padding: 18px 0;
  border-bottom: 1px solid #e0e0e0;
}

.files-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.files-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.files-count {
  color: #1976d2;
}

.file-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.file-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  background: #fafafa;
}

.file-info {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.file-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
}

.file-size {
  flex-shrink: 0;
  font-size: 12px;
  color: #757575;
}

.file-download-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  padding: 6px 10px;
  border: 1px solid #d0d7de;
  border-radius: 4px;
  background: #fff;
  font-size: 13px;
  cursor: pointer;
}

.file-download-btn:hover {
  background: #f3f4f6;
}

.files-empty {
  margin: 0;
  padding: 14px;
  border-radius: 6px;
  background: #f9fafb;
  font-size: 14px;
  color: #757575;
}

.detail-nav {
  border-bottom: 1px solid #e0e0e0;
}

.nav-row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 4px;
  font-size: 14px;
}

.nav-row + .nav-row {
  border-top: 1px solid #f0f0f0;
}

.nav-label {
  flex-shrink: 0;
  width: 56px;
  color: #757575;
}

.nav-link {
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}

.nav-link:hover {
  text-decoration: underline;
}

.nav-empty {
  color: #9e9e9e;
}

.detail-actions {
  display: flex;
  justify-content: flex-end;
  padding-top: 20px;
}

.board-empty {
  padding: 48px 16px;
  text-align: center;
  color: #757575;
}
</style>




{
  path: '/pub/board/:id',
  name: 'BoardDetail',
  component: () => import('@/view/pub/page/BoardDetailPage.vue'),
}
