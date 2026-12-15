<template>
  <div class="search-layer-wrap">
    <!-- 1. 검색 폼 입력 영역 -->
    <v-text-field
      ref="searchFieldRef"
      v-model="searchQuery"
      placeholder="검색어를 입력하세요 (↑/↓ 이동, Enter 선택)"
      prepend-inner-icon="mdi-magnify"
      variant="outlined"
      density="comfortable"
      hide-details
      clearable
      @input="handleInput"
      @focus="handleFocus"
      @click:clear="handleClear"
      @keydown="handleKeydown"
    />

    <!-- 2. 검색 폼 아래 레이어 팝업 -->
    <v-menu
      v-model="isOpen"
      :target="searchFieldRef"
      location="bottom start"
      :offset="6"
      :close-on-content-click="false"
      :close-on-back="true"
      max-width="600"
      width="100%"
    >
      <v-card elevation="6" border class="search-result-layer">
        <!-- 상단 헤더: Total Count + 닫기(X) 버튼 -->
        <div class="d-flex align-center justify-space-between px-4 py-2 border-b">
          <div class="text-body-2">
            검색결과 총
            <strong class="text-primary">{{ filteredItems.length }}</strong>건
          </div>
          <v-btn
            icon="mdi-close"
            size="small"
            variant="text"
            aria-label="검색 레이어 닫기"
            @click="closeLayer"
          />
        </div>

        <!-- 검색 결과 목록 -->
        <v-list v-if="filteredItems.length > 0" density="compact" class="py-1 max-h-list">
          <v-list-item
            v-for="(item, index) in filteredItems"
            :key="item.id"
            :ref="(el) => setItemRef(el, index)"
            :active="highlightedIndex === index || selectedItem?.id === item.id"
            :class="{ 'is-highlighted': highlightedIndex === index }"
            color="primary"
            @mouseenter="highlightedIndex = index"
            @click="selectItem(item)"
          >
            <v-list-item-title class="text-body-2">
              <!-- 검색어 하이라이트 렌더링 -->
              <template v-for="(part, idx) in getHighlightParts(item.title, searchQuery)" :key="idx">
                <mark v-if="part.match" class="search-highlight">{{ part.text }}</mark>
                <span v-else>{{ part.text }}</span>
              </template>
            </v-list-item-title>

            <template #append>
              <span class="text-caption text-medium-emphasis ml-3">
                {{ item.author }} · {{ item.date }}
              </span>
            </template>
          </v-list-item>
        </v-list>

        <!-- 결과 없음 안내 -->
        <div v-else class="pa-6 text-center text-body-2 text-medium-emphasis">
          "{{ searchQuery }}"에 대한 검색결과가 없습니다.
        </div>
      </v-card>
    </v-menu>
  </div>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue';

const searchFieldRef = ref(null);
const searchQuery = ref('');
const isOpen = ref(false);
const selectedItem = ref(null);
const highlightedIndex = ref(-1);
const itemRefs = ref([]);

const items = ref([
  { id: 1, title: 'Vuetify v-menu 레이어 팝업 커스터마이징 가이드', author: '김개발', date: '2026-12-16' },
  { id: 2, title: '테이블 내 긴 제목 말줄임 처리 방법 정리', author: '이디자인', date: '2026-12-15' },
  { id: 3, title: '검색어 하이라이트 및 자동완성 UX 패턴', author: '박프론트', date: '2026-12-14' },
  { id: 4, title: 'Vue 3 반응형 상태 관리와 검색 디바운스 적용', author: '최엔진', date: '2026-12-12' },
  { id: 5, title: '키보드 접근성(ArrowUp, ArrowDown, Enter) 구현 팁', author: '정접근', date: '2026-12-11' },
  { id: 6, title: 'Vuetify v-table 고정 폭과 말줄임 레이아웃', author: '한레이', date: '2026-12-10' },
]);

const trimmedQuery = computed(() => searchQuery.value.trim());

const filteredItems = computed(() => {
  if (!trimmedQuery.value) return [];
  const q = trimmedQuery.value.toLowerCase();
  return items.value.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q)
  );
});

// 검색 결과가 바뀔 때 하이라이트 인덱스 초기화 및 ref 배열 정리
watch(filteredItems, () => {
  highlightedIndex.value = -1;
  itemRefs.value = [];
});

watch(isOpen, (open) => {
  if (!open) {
    highlightedIndex.value = -1;
  }
});

function setItemRef(el, index) {
  if (el) {
    itemRefs.value[index] = el.$el ?? el;
  }
}

function scrollHighlightedIntoView() {
  nextTick(() => {
    const targetEl = itemRefs.value[highlightedIndex.value];
    targetEl?.scrollIntoView({ block: 'nearest' });
  });
}

function handleKeydown(e) {
  // 한글 등 IME 조합 중 Enter 키 입력 방지
  if (e.isComposing) return;

  const total = filteredItems.value.length;

  // 레이어가 닫혀 있을 때 아래 방향키로 열기
  if (!isOpen.value) {
    if (e.key === 'ArrowDown' && total > 0) {
      e.preventDefault();
      isOpen.value = true;
      highlightedIndex.value = 0;
      scrollHighlightedIntoView();
    }
    return;
  }

  if (e.key === 'ArrowDown') {
    if (total === 0) return;
    e.preventDefault(); // 입력창 커서 이동 방지
    highlightedIndex.value = (highlightedIndex.value + 1) % total;
    scrollHighlightedIntoView();
  } else if (e.key === 'ArrowUp') {
    if (total === 0) return;
    e.preventDefault();
    highlightedIndex.value = (highlightedIndex.value - 1 + total) % total;
    scrollHighlightedIntoView();
  } else if (e.key === 'Enter') {
    if (highlightedIndex.value >= 0 && highlightedIndex.value < total) {
      e.preventDefault();
      selectItem(filteredItems.value[highlightedIndex.value]);
    }
  } else if (e.key === 'Escape') {
    e.preventDefault();
    closeLayer();
  }
}

function getHighlightParts(text, query) {
  const q = query.trim();
  if (!q) return [{ text, match: false }];

  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex).filter((s) => s !== '');
  const lowerQ = q.toLowerCase();

  return parts.map((part) => ({
    text: part,
    match: part.toLowerCase() === lowerQ,
  }));
}

function handleInput() {
  isOpen.value = trimmedQuery.value.length > 0;
}

function handleFocus() {
  if (trimmedQuery.value.length > 0) {
    isOpen.value = true;
  }
}

function handleClear() {
  searchQuery.value = '';
  highlightedIndex.value = -1;
  isOpen.value = false;
}

function closeLayer() {
  isOpen.value = false;
}

function selectItem(item) {
  selectedItem.value = item;
  searchQuery.value = item.title;
  highlightedIndex.value = -1;
  isOpen.value = false;
}
</script>

<style scoped>
.search-layer-wrap {
  width: 100%;
  max-width: 600px;
}

.max-h-list {
  max-height: 240px;
  overflow-y: auto;
}

.is-highlighted {
  background-color: rgba(var(--v-theme-primary), 0.12);
}

.search-highlight {
  background-color: #fff59d;
  color: inherit;
  padding: 0 2px;
  border-radius: 2px;
  font-weight: 600;
}
</style>
