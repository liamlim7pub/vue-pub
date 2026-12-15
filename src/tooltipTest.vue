<template>
  <!-- 1. 목록 영역: 게시판 테이블 -->
  <v-container>
    <v-card elevation="2">
      <v-table hover aria-label="게시판 목록">
        <thead>
          <tr>
            <th scope="col" class="text-left">제목</th>
            <th scope="col" class="text-left" style="width: 160px;">등록일</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in listData" :key="item.id ?? index">
            <!-- 제목 셀에만 호버/키보드 포커스 트리거 적용 -->
            <td
              tabindex="0"
              :aria-describedby="isCurrentRow(index) ? activeTooltipId : undefined"
              class="font-weight-medium title-cell-trigger"
              @mouseenter="openTooltip($event, item, index)"
              @mouseleave="closeTooltip"
              @focus="openTooltip($event, item, index)"
              @blur="closeTooltip"
            >
              {{ item.제목 }}
            </td>
            <td>{{ item.등록일 }}</td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </v-container>

  <!-- 2. 툴팁 영역: v-container 바깥에 단일 배치 -->
  <v-tooltip
    :id="activeTooltipId"
    v-model="isTooltipOpen"
    :target="tooltipTarget"
    location="bottom start"
    :open-on-hover="false"
    :open-on-focus="false"
    :aria-label="hoveredItem ? `${hoveredItem.제목} 상세 내용` : undefined"
  >
    <div v-if="hoveredItem" class="pa-2 tooltip-box">
      <div
        v-for="(sub, subIndex) in hoveredItem.내용"
        :key="subIndex"
        :class="{ 'mb-2': subIndex !== hoveredItem.내용.length - 1 }"
      >
        <div class="text-subtitle-2 font-weight-bold text-amber-lighten-2">
          • {{ sub.서브제목 }}
        </div>
        <div class="text-body-2 pl-3">
          {{ sub.서브내용 }}
        </div>
      </div>
    </div>
  </v-tooltip>
</template>

<script setup>
import { ref, computed } from 'vue';

const listData = ref([
  {
    id: 1,
    제목: '2026년 4분기 시스템 정기 점검 안내',
    등록일: '2026-12-10',
    내용: [
      { 서브제목: '점검 일시', 서브내용: '12월 20일 02:00 ~ 06:00 (4시간)' },
      { 서브제목: '점검 대상', 서브내용: '전체 API 서버 및 데이터베이스' },
      { 서브제목: '영향 범위', 서브내용: '점검 시간 동안 서비스 접속 불가' }
    ]
  },
  {
    id: 2,
    제목: '신규 보안 정책 업데이트 적용',
    등록일: '2026-12-14',
    내용: [
      { 서브제목: '비밀번호 규칙', 서브내용: '특수문자 2개 이상 포함 필수' },
      { 서브제목: '2단계 인증', 서브내용: '관리자 계정 OTP 의무화' }
    ]
  }
]);

const isTooltipOpen = ref(false);
const tooltipTarget = ref(null);
const hoveredItem = ref(null);
const hoveredIndex = ref(null);

const activeTooltipId = computed(() =>
  hoveredIndex.value !== null ? `board-title-tooltip-${hoveredIndex.value}` : 'board-title-tooltip'
);

function isCurrentRow(index) {
  return isTooltipOpen.value && hoveredIndex.value === index;
}

function openTooltip(event, item, index) {
  tooltipTarget.value = event.currentTarget;
  hoveredItem.value = item;
  hoveredIndex.value = index;
  isTooltipOpen.value = true;
}

function closeTooltip() {
  isTooltipOpen.value = false;
  hoveredIndex.value = null;
}
</script>

<style scoped>
/* 제목 셀 호버/포커스 시 시각적 피드백 */
.title-cell-trigger {
  cursor: pointer;
}

.title-cell-trigger:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.title-cell-trigger:focus-visible {
  outline: 2px solid rgb(var(--v-theme-primary));
  outline-offset: -2px;
  background-color: rgba(var(--v-theme-primary), 0.08);
}

.tooltip-box {
  max-width: 360px;
  white-space: normal;
  word-break: keep-all;
}
</style>
