<script setup>
import { ref, computed, watch } from 'vue';
import { FAQ_MOCK_DATA, FAQ_CATEGORY_MAP } from '../mock/faqMock';

const activeTab = ref('ALL');

// 입력 중인 값 vs 실제 적용된 검색어
const searchInput = ref('');
const appliedKeyword = ref('');

const openedIds = ref([]);
const faqList = ref(Array.isArray(FAQ_MOCK_DATA) ? FAQ_MOCK_DATA : []);

const currentPage = ref(1);
const itemsPerPage = 5;

const filteredFaqList = computed(() => {
  const keyword = (appliedKeyword.value ?? '').trim().toLowerCase();

  return faqList.value.filter((item) => {
    const matchTab =
      activeTab.value === 'ALL' || item.category === activeTab.value;

    if (!matchTab) return false;
    if (!keyword) return true;

    const categoryLabel = (
      FAQ_CATEGORY_MAP[item.category] ?? item.category ?? ''
    ).toLowerCase();
    const question = (item.question ?? '').toLowerCase();
    const answer = (item.answer ?? '').toLowerCase();

    return (
      question.includes(keyword) ||
      answer.includes(keyword) ||
      categoryLabel.includes(keyword)
    );
  });
});

const totalPages = computed(() => {
  return Math.max(1, Math.ceil(filteredFaqList.value.length / itemsPerPage));
});

const pagedFaqList = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return filteredFaqList.value.slice(start, start + itemsPerPage);
});

// 엔터 또는 검색 버튼 클릭 시 실행
const handleSearch = () => {
  appliedKeyword.value = (searchInput.value ?? '').trim();
  currentPage.value = 1;
  openedIds.value = [];
};

// 입력창 클리어 시 전체 목록으로 복귀
const handleClear = () => {
  searchInput.value = '';
  appliedKeyword.value = '';
  currentPage.value = 1;
  openedIds.value = [];
};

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

    <!-- 검색 입력 + 엔터/버튼 실행 -->
    <div class="faq-toolbar">
      <form class="faq-search-form" @submit.prevent="handleSearch">
        <v-text-field
          v-model="searchInput"
          class="faq-search"
          label="질문 또는 답변 검색"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          density="compact"
          hide-details
          clearable
          @click:clear="handleClear"
        />
        <v-btn
          type="submit"
          color="primary"
          variant="flat"
          height="40"
        >
          검색
        </v-btn>
      </form>

      <span class="faq-result-count">
        총 <strong>{{ filteredFaqList.length }}</strong>건
      </span>
    </div>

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

    <div v-else class="faq-empty">
      {{ appliedKeyword ? '검색 결과가 없습니다.' : '등록된 FAQ가 없습니다.' }}
    </div>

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

.faq-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 14px;
}

.faq-search-form {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  max-width: 460px;
}

.faq-search {
  flex: 1;
}

.faq-result-count {
  flex-shrink: 0;
  font-size: 13px;
  color: #6b7280;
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
