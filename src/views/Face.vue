export const FAQ_CATEGORY_MAP = {
  ALL: '전체',
  AA: 'A분류',
  BB: 'B분류',
  CC: 'C분류',
  DD: 'D분류',
};

export const FAQ_MOCK_DATA = [
  {
    id: 1,
    category: 'AA',
    question: 'A분류 운영 가이드라인은 어디서 확인하나요?',
    answer:
      '최신 v2 가이드라인은 사내 문서함에서 확인하실 수 있습니다.\n컴포넌트 네이밍과 접근성 항목을 먼저 점검해 주세요.',
  },
  {
    id: 2,
    category: 'BB',
    question: 'B분류 시스템 점검 시간에는 조회가 불가능한가요?',
    answer: '정기 점검 시간 동안 일부 실시간 조회 및 저장 기능이 일시 중단됩니다.',
  },
  {
    id: 3,
    category: 'CC',
    question: 'C분류 분기별 리포트 양식을 수정해서 제출해도 되나요?',
    answer: '필수 컬럼명만 유지된다면 사내 양식에 맞게 일부 서식을 조정하셔도 됩니다.',
  },
  {
    id: 4,
    category: 'DD',
    question: 'D분류 접근성 검수 시 꼭 확인해야 할 항목은 무엇인가요?',
    answer: '키보드 포커스 이동, 명도 대비, 대체 텍스트 누락 여부를 우선 확인합니다.',
  },
  {
    id: 5,
    category: 'AA',
    question: 'A분류 UI 컴포넌트 변경 이력은 어디서 볼 수 있나요?',
    answer: '릴리스 노트에서 버전별 차이를 확인하실 수 있습니다.',
  },
  {
    id: 6,
    category: 'BB',
    question: 'B분류 교육 자료는 신규 인원도 열람할 수 있나요?',
    answer: '네, 사내 계정으로 로그인한 상태라면 누구나 열람할 수 있습니다.',
  },
];





<script setup>
import { ref, computed, watch } from 'vue';
import { FAQ_MOCK_DATA, FAQ_CATEGORY_MAP } from '../mock/faqMock';

const activeTab = ref('ALL');
const openedIds = ref([]);
const faqList = ref(Array.isArray(FAQ_MOCK_DATA) ? FAQ_MOCK_DATA : []);

const currentPage = ref(1);
const itemsPerPage = 5;

const filteredFaqList = computed(() => {
  if (activeTab.value === 'ALL') {
    return faqList.value;
  }
  return faqList.value.filter((item) => item.category === activeTab.value);
});

const totalPages = computed(() => {
  return Math.max(1, Math.ceil(filteredFaqList.value.length / itemsPerPage));
});

const pagedFaqList = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return filteredFaqList.value.slice(start, start + itemsPerPage);
});

watch(activeTab, () => {
  currentPage.value = 1;
  openedIds.value = [];
});

watch(currentPage, () => {
  openedIds.value = [];
});
</script>

<template>
  <section class="faq-page">
    <v-tabs v-model="activeTab" class="faq-tabs" color="primary">
      <v-tab value="ALL">전체</v-tab>
      <v-tab value="AA">A분류</v-tab>
      <v-tab value="BB">B분류</v-tab>
      <v-tab value="CC">C분류</v-tab>
      <v-tab value="DD">D분류</v-tab>
    </v-tabs>

    <v-expansion-panels
      v-if="pagedFaqList.length > 0"
      v-model="openedIds"
      class="faq-panels"
      variant="accordion"
      multiple
    >
      <v-expansion-panel
        v-for="item in pagedFaqList"
        :key="item.id"
        :value="item.id"
        class="faq-panel"
      >
        <v-expansion-panel-title class="faq-title">
          <div class="faq-title-inner">
            <span class="faq-q-mark" aria-hidden="true">Q</span>
            <span class="faq-category">
              {{ FAQ_CATEGORY_MAP[item.category] ?? item.category }}
            </span>
            <span class="faq-question">{{ item.question }}</span>
          </div>
        </v-expansion-panel-title>

        <v-expansion-panel-text class="faq-body">
          <div class="faq-answer-wrap">
            <span class="faq-a-mark" aria-hidden="true">A</span>
            <p class="faq-answer">{{ item.answer }}</p>
          </div>
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>

    <div v-else class="faq-empty">등록된 FAQ가 없습니다.</div>

    <div class="faq-pagination">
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
.faq-tabs {
  border-bottom: 1px solid #e0e0e0;
}

.faq-panels {
  margin-top: 12px;
  border-top: 2px solid #222;
}

.faq-panel {
  border-bottom: 1px solid #e5e7eb;
}

.faq-title-inner {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding-right: 8px;
}

.faq-q-mark,
.faq-a-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 700;
}

.faq-q-mark {
  background: #1976d2;
  color: #fff;
}

.faq-a-mark {
  background: #eef2f7;
  color: #334155;
}

.faq-category {
  flex-shrink: 0;
  padding: 2px 8px;
  border-radius: 999px;
  background: #f3f4f6;
  font-size: 12px;
  color: #374151;
}

.faq-question {
  flex: 1;
  min-width: 0;
  font-size: 15px;
  font-weight: 600;
}

.faq-body {
  background: #fafafa;
}

.faq-answer-wrap {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.faq-answer {
  margin: 0;
  white-space: pre-line;
  line-height: 1.7;
  color: #333;
}

.faq-empty {
  padding: 40px 16px;
  text-align: center;
  color: #757575;
}

.faq-pagination {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}
</style>
