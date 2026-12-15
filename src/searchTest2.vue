<template>
  <div class="search-box">
    <v-text-field
      ref="inputRef"
      v-model="keyword"
      placeholder="검색어 입력 (예: Vuetify, 레이어, 목록)"
      prepend-inner-icon="mdi-magnify"
      variant="outlined"
      density="comfortable"
      hide-details
      clearable
      @update:model-value="onInput"
      @click:clear="closeLayer"
      @keydown="onKeydown"
    />

    <v-menu
      v-model="open"
      :target="inputRef"
      location="bottom start"
      :offset="6"
      :close-on-content-click="false"
      max-width="600"
      width="100%"
    >
      <v-card elevation="6" border>
        <!-- 상단: Total Count + 닫기(X) -->
        <div class="d-flex align-center justify-space-between px-4 py-2 border-b">
          <span class="text-body-2">
            총 <strong class="text-primary">{{ list.length }}</strong>건
          </span>
          <v-btn icon="mdi-close" size="small" variant="text" @click="closeLayer" />
        </div>

        <!-- 결과 목록 -->
        <v-list v-if="list.length" density="compact" class="py-1 list-scroll">
          <v-list-item
            v-for="(item, idx) in list"
            :key="item.id"
            :active="activeIdx === idx"
            color="primary"
            @mouseenter="activeIdx = idx"
            @click="pickItem(item)"
          >
            <v-list-item-title class="text-body-2">
              <template v-for="(seg, i) in highlightParts(item.title, keyword)" :key="i">
                <mark v-if="seg.hit" class="mark">{{ seg.text }}</mark>
                <span v-else>{{ seg.text }}</span>
              </template>
            </v-list-item-title>

            <template #append>
              <span class="text-caption text-medium-emphasis ml-2">
                {{ item.author }} · {{ item.date }}
              </span>
            </template>
          </v-list-item>
        </v-list>

        <div v-else class="pa-6 text-center text-body-2 text-medium-emphasis">
          검색결과가 없습니다.
        </div>
      </v-card>
    </v-menu>

    <!-- 퍼블 확인용 선택 결과 표시 -->
    <div v-if="picked" class="mt-3 pa-2 text-caption bg-grey-lighten-4 rounded">
      선택됨: <strong>{{ picked.title }}</strong> ({{ picked.author }})
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';

const inputRef = ref(null);
const keyword = ref('');
const open = ref(false);
const activeIdx = ref(-1);
const picked = ref(null);

const dummyData = [
  { id: 1, title: 'Vuetify v-menu 검색 레이어 팝업 샘플', author: '홍길동', date: '2026-12-16' },
  { id: 2, title: '목록 선택 및 키보드 방향키 이동 테스트', author: '김영희', date: '2026-12-15' },
  { id: 3, title: '검색어 하이라이트 스타일 확인용 항목', author: '이철수', date: '2026-12-14' },
  { id: 4, title: '퍼블리싱 UI 레이아웃 검수 가이드', author: '박민수', date: '2026-12-13' },
];

const list = computed(() => {
  const q = keyword.value.trim().toLowerCase();
  if (!q) return [];
  return dummyData.filter((d) => d.title.toLowerCase().includes(q) || d.author.toLowerCase().includes(q));
});

function highlightParts(text, q) {
  const word = q.trim();
  if (!word) return [{ text, hit: false }];
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text
    .split(new RegExp(`(${escaped})`, 'gi'))
    .filter(Boolean)
    .map((part) => ({ text: part, hit: part.toLowerCase() === word.toLowerCase() }));
}

function onInput(val) {
  activeIdx.value = -1;
  open.value = Boolean(val && val.trim());
}

function onKeydown(e) {
  if (e.isComposing || !open.value || !list.value.length) return;

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    activeIdx.value = (activeIdx.value + 1) % list.value.length;
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    activeIdx.value = (activeIdx.value - 1 + list.value.length) % list.value.length;
  } else if (e.key === 'Enter' && activeIdx.value >= 0) {
    e.preventDefault();
    pickItem(list.value[activeIdx.value]);
  } else if (e.key === 'Escape') {
    closeLayer();
  }
}

function pickItem(item) {
  picked.value = item;
  keyword.value = item.title;
  closeLayer();
}

function closeLayer() {
  open.value = false;
  activeIdx.value = -1;
}
</script>

<style scoped>
.search-box {
  max-width: 600px;
}

.list-scroll {
  max-height: 240px;
  overflow-y: auto;
}

.mark {
  background: #fff59d;
  color: inherit;
  padding: 0 2px;
  font-weight: 600;
}
</style>
