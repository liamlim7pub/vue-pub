<template>
  <div class="search-form">
    <div class="search-box">
      <TebSearchFormInput
        ref="inputRef"
        v-model="keyword"
        :expanded="open"
        results-id="search-results"
        @update:model-value="handleSearchInput"
      />

      <v-menu
        v-model="open"
        :target="menuTarget"
        location="bottom start"
        :offset="6"
        :close-on-content-click="false"
        max-width="600"
        width="100%"
      >
        <v-card id="search-results" aria-label="검색 결과" role="region">
          <!-- 상단: Total Count + 닫기(X) -->
          <div class="d-flex align-center justify-space-between px-4 py-2 border-b">
            <span aria-live="polite" class="text-body-2" role="status">
              총 <strong class="text-primary">{{ list.length }}</strong>건
            </span>
            <v-btn
              aria-label="검색 결과 닫기"
              icon="mdi-close"
              size="small"
              variant="text"
              @click="open = false"
            />
          </div>

          <!-- 결과 목록 -->
          <v-list
            v-if="list.length"
            aria-label="검색 결과 목록"
            density="compact"
            class="py-1 list-scroll"
          >
            <v-list-item
              v-for="item in list"
              :key="item.id"
              color="primary"
              @click="selectItem(item)"
            >
              <v-list-item-title class="result-line text-body-2 font-weight-medium">
                <template v-for="(seg, i) in highlightParts(item.name, keyword)" :key="i">
                  <mark v-if="seg.hit" class="mark">{{ seg.text }}</mark>
                  <span v-else>{{ seg.text }}</span>
                </template>
                <span> / {{ item.company }} / {{ item.department }} / {{ item.position }} / </span>
                <template v-for="(seg, i) in highlightParts(item.email, keyword)" :key="i">
                  <mark v-if="seg.hit" class="mark">{{ seg.text }}</mark>
                  <span v-else>{{ seg.text }}</span>
                </template>
              </v-list-item-title>
            </v-list-item>
          </v-list>

          <div v-else class="pa-6 text-center text-body-2 text-medium-emphasis" role="status">
            검색결과가 없습니다.
          </div>
        </v-card>
      </v-menu>
    </div>

    <v-table class="mt-6" density="comfortable">
      <caption class="text-left pa-4">
        초기 목록 및 검색으로 추가한 항목
      </caption>
      <thead>
        <tr>
          <th scope="col">이름</th>
          <th scope="col">회사</th>
          <th scope="col">부서</th>
          <th scope="col">직급</th>
          <th scope="col">이메일</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in tableItems" :key="item.id">
          <th scope="row">{{ item.name }}</th>
          <td>{{ item.company }}</td>
          <td>{{ item.department }}</td>
          <td>{{ item.position }}</td>
          <td>{{ item.email }}</td>
        </tr>
      </tbody>
    </v-table>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import TebSearchFormInput from './TebSearchFormInput.vue'

// Props: 페이지에서 전달받은 검색 목업 데이터입니다.
const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
})

// Refs: 검색어와 팝업 상태처럼 화면에서 바뀌는 값을 보관합니다.
// inputRef는 메뉴가 검색 입력란 아래에 열리도록 입력 컴포넌트를 참조합니다.
const inputRef = ref(null)
const keyword = ref('')
const open = ref(false)
const tableItems = ref(props.items.slice(0, 3))

// Computed: 입력 컴포넌트가 노출한 실제 요소를 메뉴의 기준 위치로 사용합니다.
const menuTarget = computed(() => inputRef.value?.target ?? null)

// 검색어가 바뀔 때 이름 또는 이메일에 일치하는 결과만 다시 계산합니다.
const list = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  if (!q) return []
  return props.items.filter(
    (item) => item.name.toLowerCase().includes(q) || item.email.toLowerCase().includes(q),
  )
})

// Methods: 검색어가 비어 있지 않을 때만 결과 팝업을 엽니다.
const handleSearchInput = (value) => {
  open.value = Boolean(value?.trim())
}

// 검색어가 일반 텍스트로 표시될 부분과 주황색으로 강조할 부분을 나눕니다.
// 정규식 특수문자를 먼저 이스케이프해 검색어가 정규식으로 잘못 해석되지 않게 합니다.
const highlightParts = (text, q) => {
  const word = q.trim()
  if (!word) return [{ text, hit: false }]
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return text
    .split(new RegExp(`(${escaped})`, 'gi'))
    .filter(Boolean)
    .map((part) => ({ text: part, hit: part.toLowerCase() === word.toLowerCase() }))
}

// 결과를 선택하면 콘솔에 내용을 기록하고, 입력란에는 이름을 남긴 뒤 팝업을 닫습니다.
const selectItem = (item) => {
  console.log('선택된 검색 결과:', item)
  if (!tableItems.value.some((tableItem) => tableItem.id === item.id)) {
    tableItems.value.push(item)
  }
  keyword.value = item.name
  open.value = false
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

.result-line {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mark {
  background: transparent;
  color: #ef6c00;
  font-weight: 700;
}
</style>
