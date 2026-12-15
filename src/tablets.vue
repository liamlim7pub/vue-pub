<template>
  <!-- 가로 830px 고정 영역 -->
  <div class="table-wrapper">
    <v-table class="custom-table">
      <thead>
        <tr>
          <th class="col-title">제목</th>
          <th class="col-author">등록자</th>
          <th class="col-date">등록일</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.id">
          <td class="col-title">
            <span class="ellipsis-text">{{ item.title }}</span>
          </td>
          <td class="col-author">{{ item.author }}</td>
          <td class="col-date">{{ item.date }}</td>
        </tr>
      </tbody>
    </v-table>
  </div>
</template>

<script setup>
const items = [
  {
    id: 1,
    title: '가변 영역 테스트를 위한 매우 긴 제목입니다. 830px 영역을 넘어가면 말줄임표가 표시되어야 합니다.',
    author: '홍길동',
    date: '2026-12-16',
  },
  {
    id: 2,
    title: '짧은 제목',
    author: '관리자',
    date: '2026-12-15',
  },
];
</script>

<style scoped>
/* 전체 컨테이너 고정 폭 */
.table-wrapper {
  width: 830px;
  border: 1px solid #e0e0e0;
}

/* 1. 테이블 레이아웃 고정 (필수) */
.custom-table :deep(table) {
  width: 100%;
  table-layout: fixed;
}

/* 2. tr을 flex 컨테이너로 설정하거나 th/td 정렬 통일 */
.custom-table :deep(tr) {
  display: flex;
  width: 100%;
}

/* 3. th, td 공통 flex 설정 */
.custom-table :deep(th),
.custom-table :deep(td) {
  display: flex;
  align-items: center;
  box-sizing: border-box;
}

/* 제목: 남은 영역 전체 차지 + flex 줄어듦 허용(min-width: 0) */
.col-title {
  flex: 1;
  min-width: 0; /* 이 속성이 없으면 말줄임이 작동하지 않음 */
}

/* 실제 텍스트 말줄임 처리 */
.ellipsis-text {
  display: block;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 등록자: 고정 사이즈 (예: 120px) */
.col-author {
  width: 120px;
  flex-shrink: 0;
  justify-content: center;
}

/* 등록일: 고정 사이즈 (예: 130px) */
.col-date {
  width: 130px;
  flex-shrink: 0;
  justify-content: center;
}
</style>
