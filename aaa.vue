<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  selectedIds: {
    type: Array,
    default: () => [],
  },
  placeholder: {
    type: String,
    default: '검색어 입력 후 엔터 또는 검색 버튼 클릭',
  },
  allowDuplicate: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:selectedIds', 'search', 'select', 'remove', 'clear'])

const inputKeyword = ref('')
const appliedKeyword = ref('')
const hasSearched = ref(false)
const searchResults = ref([])

const selectedItems = computed(() => {
  const map = new Map(props.items.map((item) => [item.id, item]))
  return props.selectedIds.map((id) => map.get(id)).filter(Boolean)
})

function isSelected(id) {
  return props.selectedIds.includes(id)
}

function handleSearch() {
  const query = inputKeyword.value.trim().toLowerCase()
  appliedKeyword.value = inputKeyword.value.trim()
  hasSearched.value = true

  if (!query) {
    searchResults.value = [...props.items]
  } else {
    searchResults.value = props.items.filter((item) => {
      const label = String(item.label ?? '').toLowerCase()
      const sub = String(item.sub ?? '').toLowerCase()
      return label.includes(query) || sub.includes(query)
    })
  }

  emit('search', appliedKeyword.value)
}

function handleResetSearch() {
  inputKeyword.value = ''
  appliedKeyword.value = ''
  hasSearched.value = false
  searchResults.value = []
}

function handleSelect(item) {
  if (!props.allowDuplicate && isSelected(item.id)) {
    return
  }

  const nextIds = [...props.selectedIds, item.id]
  emit('update:selectedIds', nextIds)
  emit('select', item)
}

function handleRemove(id) {
  const nextIds = props.selectedIds.filter((itemId) => itemId !== id)
  emit('update:selectedIds', nextIds)
  emit('remove', id)
}

function handleClear() {
  emit('update:selectedIds', [])
  emit('clear')
}
</script>

<template>
  <div class="search-picker">
    <!-- 1. 검색 입력 + 검색 버튼 영역 -->
    <div class="search-picker__bar">
      <input
        v-model="inputKeyword"
        type="text"
        class="search-picker__input"
        :placeholder="placeholder"
        @keydown.enter="handleSearch"
      />
      <button type="button" class="search-picker__btn search-picker__btn--primary" @click="handleSearch">
        검색
      </button>
      <button
        v-if="hasSearched || inputKeyword"
        type="button"
        class="search-picker__btn"
        @click="handleResetSearch"
      >
        초기화
      </button>
    </div>

    <!-- 2. 조회된 검색 결과 영역 (검색 실행 후 노출) -->
    <div v-if="hasSearched" class="search-picker__results-wrap">
      <div class="search-picker__section-header">
        <span class="search-picker__section-title">
          검색 결과 ({{ searchResults.length }})
          <template v-if="appliedKeyword"> - "{{ appliedKeyword }}"</template>
        </span>
      </div>

      <ul v-if="searchResults.length > 0" class="search-picker__result-list">
        <li v-for="item in searchResults" :key="item.id" class="search-picker__result-item">
          <div class="search-picker__info">
            <span class="search-picker__label">{{ item.label }}</span>
            <span v-if="item.sub" class="search-picker__sub">{{ item.sub }}</span>
          </div>

          <button
            type="button"
            class="search-picker__add-btn"
            :disabled="!allowDuplicate && isSelected(item.id)"
            @click="handleSelect(item)"
          >
            {{ !allowDuplicate && isSelected(item.id) ? '추가됨' : '추가' }}
          </button>
        </li>
      </ul>

      <p v-else class="search-picker__empty">일치하는 검색 결과가 없습니다.</p>
    </div>

    <!-- 3. 선택된 항목 목록 영역 -->
    <div class="search-picker__selected-wrap">
      <div class="search-picker__section-header">
        <span class="search-picker__section-title">선택된 목록 ({{ selectedItems.length }})</span>
        <button
          v-if="selectedItems.length > 0"
          type="button"
          class="search-picker__btn"
          @click="handleClear"
        >
          전체 삭제
        </button>
      </div>

      <ul v-if="selectedItems.length > 0" class="search-picker__selected-list">
        <li v-for="item in selectedItems" :key="item.id" class="search-picker__selected-item">
          <div class="search-picker__info">
            <span class="search-picker__label">{{ item.label }}</span>
            <span v-if="item.sub" class="search-picker__sub">{{ item.sub }}</span>
          </div>

          <button
            type="button"
            class="search-picker__remove-btn"
            aria-label="항목 삭제"
            @click="handleRemove(item.id)"
          >
            삭제
          </button>
        </li>
      </ul>

      <p v-else class="search-picker__empty">선택된 항목이 없습니다.</p>
    </div>
  </div>
</template>

<style scoped>
.search-picker {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.search-picker__bar {
  display: flex;
  align-items: center;
  gap: 8px;
}

.search-picker__input {
  flex: 1 1 0%;
  min-width: 0;
  padding: 8px 12px;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
}

.search-picker__btn,
.search-picker__add-btn,
.search-picker__remove-btn {
  flex-shrink: 0;
  white-space: nowrap;
  padding: 8px 12px;
  font-size: 13px;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
}

.search-picker__btn--primary {
  border-color: #1570ef;
  background: #1570ef;
  color: #fff;
}

.search-picker__add-btn:disabled {
  opacity: 0.6;
  cursor: default;
}

.search-picker__results-wrap,
.search-picker__selected-wrap {
  border: 1px solid #e4e7ec;
  border-radius: 8px;
  padding: 12px;
}

.search-picker__section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.search-picker__section-title {
  font-size: 14px;
  font-weight: 600;
}

.search-picker__result-list,
.search-picker__selected-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.search-picker__result-item,
.search-picker__selected-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 6px;
  background: #f9fafb;
}

.search-picker__info {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.search-picker__sub {
  font-size: 12px;
  color: #667085;
}

.search-picker__empty {
  margin: 0;
  padding: 12px;
  font-size: 13px;
  color: #667085;
  text-align: center;
}
</style>
