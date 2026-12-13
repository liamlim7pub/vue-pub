<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'

import {
  initialMeetingRoomCollections,
  meetingRoomItems,
} from '../../data/meetingRoomRosterMockData.js'

defineOptions({ name: 'MeetingRoomTabContentV2' })

const props = defineProps({
  active: { type: Boolean, required: true },
})

// 퍼블 시연용 데이터와 문구입니다. 실제 서버 저장이나 API 요청은 하지 않습니다.
const collectionIcon = 'mdi-video-outline'
const collectionLabel = '영상회의실'
const countSuffix = '개 항목'
const createPlaceholder = '새 목록 이름'
const initialCollections = initialMeetingRoomCollections
const itemLabel = '영상회의실'
const items = meetingRoomItems
const searchLabel = '영상회의실 검색'
const searchMode = 'dialog'
const searchPlaceholder = '영상회의실 검색'
const tableHeaders = [
  { title: '회의실명', key: 'title' },
  { title: '건물', key: 'category' },
  { title: '위치 및 수용 인원', key: 'detail' },
]
const tableLabel = '영상회의실 목록'
const pickerTitleId = 'meeting-room-picker-title'

// 초기 목록을 복사해 이 화면 안에서만 추가·수정·삭제되도록 합니다.
const state = reactive({
  collections: initialCollections.map((collection) => ({
    ...collection,
    items: [...collection.items],
  })),
  selectedCollectionId: initialCollections[0]?.id ?? null,
  selectedRowIds: [],
})

const collectionFormOpen = ref(false)
const collectionFormMode = ref('create')
const collectionFormTargetId = ref(null)
const collectionName = ref('')
const collectionNameInput = ref(null)
const collectionCreateButton = ref(null)
const pickerOpen = ref(false)
const pickerMode = ref('add')
const pickerQuery = ref('')
const searchQuery = ref('')
const searchMenuOpen = ref(false)
const statusMessage = ref('')

// 현재 선택한 목록을 찾아 화면 여러 곳에서 함께 사용합니다.
const selectedCollection = computed(
  () =>
    state.collections.find((collection) => collection.id === state.selectedCollectionId) ?? null,
)

// 선택한 목록에 없는 항목만 검색·추가 후보로 보여 줍니다.
function getAvailableItems(query, showAllWhenEmpty = false) {
  const normalizedQuery = query.trim().toLocaleLowerCase('ko-KR')
  if (!selectedCollection.value) return []
  if (!normalizedQuery && !showAllWhenEmpty) return []

  return items.filter((item) => {
    const searchableText = `${item.title} ${item.category} ${item.detail}`.toLocaleLowerCase(
      'ko-KR',
    )
    const matchesText = !normalizedQuery || searchableText.includes(normalizedQuery)
    const isAlreadyAdded = selectedCollection.value.items.some((row) => row.id === item.id)
    return matchesText && !isAlreadyAdded
  })
}

// 검색창과 추가 다이얼로그가 같은 필터 규칙을 사용합니다.
const searchResults = computed(() => getAvailableItems(searchQuery.value))
const pickerItems = computed(() => getAvailableItems(pickerQuery.value, true))

const deleteDisabled = computed(
  () => !selectedCollection.value || state.selectedRowIds.length === 0,
)

const allRowsSelected = computed(
  () =>
    Boolean(selectedCollection.value?.items.length) &&
    selectedCollection.value.items.every((item) => state.selectedRowIds.includes(item.id)),
)

const someRowsSelected = computed(() => state.selectedRowIds.length > 0 && !allRowsSelected.value)

// 입력 폼을 열 때 키보드 입력 위치를 바로 이동합니다.
watch(collectionFormOpen, async (isOpen) => {
  if (isOpen) {
    await nextTick()
    collectionNameInput.value?.focus()
  }
})

// 탭을 벗어나면 임시 입력·검색 UI만 닫고, 작성한 목업 상태는 유지합니다.
watch(
  () => props.active,
  () => {
    collectionFormOpen.value = false
    collectionFormTargetId.value = null
    collectionName.value = ''
    pickerOpen.value = false
    pickerQuery.value = ''
    searchQuery.value = ''
    searchMenuOpen.value = false
    statusMessage.value = ''
  },
)

// Vuetify 버튼 refs는 컴포넌트 인스턴스이므로 실제 DOM 버튼에 포커스를 돌립니다.
function focusCollectionCreateButton() {
  const buttonElement = collectionCreateButton.value?.$el
  if (buttonElement instanceof HTMLElement) buttonElement.focus()
}

function selectCollection(collectionId) {
  state.selectedCollectionId = collectionId
  state.selectedRowIds = []
  statusMessage.value = ''
}

// 생성·이름 변경에 같은 입력 폼을 쓰고, 열 때 입력란에 포커스를 둡니다.
function openCollectionForm(mode, collection = null) {
  collectionFormMode.value = mode
  collectionFormTargetId.value = collection?.id ?? null
  collectionName.value = mode === 'rename' ? collection.name : ''
  collectionFormOpen.value = true
}

function closeCollectionForm() {
  collectionFormOpen.value = false
  collectionFormTargetId.value = null
  collectionName.value = ''
  nextTick(focusCollectionCreateButton)
}

// Enter로 제출된 이름을 검사한 뒤 새 목록을 만들거나 기존 이름을 갱신합니다.
function saveCollection() {
  const trimmedName = collectionName.value.trim()
  if (!trimmedName) {
    collectionNameInput.value?.focus()
    return
  }

  const collectionToRename = state.collections.find(
    (collection) => collection.id === collectionFormTargetId.value,
  )

  if (collectionFormMode.value === 'rename' && collectionToRename) {
    collectionToRename.name = trimmedName
    statusMessage.value = `${trimmedName} 목록의 이름을 변경했습니다.`
  } else {
    const newCollection = {
      id: `${collectionLabel}-${Date.now()}`,
      name: trimmedName,
      items: [],
    }
    state.collections.push(newCollection)
    state.selectedCollectionId = newCollection.id
    state.selectedRowIds = []
    statusMessage.value = `${trimmedName} 목록을 만들었습니다.`
  }

  closeCollectionForm()
}

// 삭제 후 현재 선택 목록이 없어지면 인접한 목록을 선택합니다.
function deleteCollection(collection) {
  const collectionIndex = state.collections.findIndex((item) => item.id === collection.id)
  if (collectionIndex === -1) return

  state.collections.splice(collectionIndex, 1)

  if (state.selectedCollectionId === collection.id) {
    const nextCollection =
      state.collections[Math.min(collectionIndex, state.collections.length - 1)]
    state.selectedCollectionId = nextCollection?.id ?? null
    state.selectedRowIds = []
  }

  if (collectionFormTargetId.value === collection.id) closeCollectionForm()
  statusMessage.value = `${collection.name} 목록을 삭제했습니다.`
  nextTick(focusCollectionCreateButton)
}

// 추가 버튼과 검색 버튼은 같은 다이얼로그를 다른 제목으로 엽니다.
function openPicker(mode) {
  pickerMode.value = mode
  pickerQuery.value = ''
  pickerOpen.value = true
}

// 목업 항목은 현재 선택된 목록에만 추가하고 중복은 막습니다.
function addItem(item) {
  if (!selectedCollection.value) return
  if (selectedCollection.value.items.some((row) => row.id === item.id)) return

  selectedCollection.value.items.push(item)
  statusMessage.value = `${item.title} 항목을 ${selectedCollection.value.name} 목록에 추가했습니다.`
}

function addPickerItem(item) {
  addItem(item)
  pickerOpen.value = false
}

// 자동완성에서 고른 항목을 추가한 뒤 검색창을 초기화합니다.
function addSearchResult(item) {
  if (!item || typeof item !== 'object') return

  addItem(item)
  nextTick(() => {
    searchQuery.value = ''
    searchMenuOpen.value = false
  })
}

// 선택한 행만 삭제하고, 삭제 후에는 전체 선택 상태도 초기화합니다.
function deleteSelectedRows() {
  if (!selectedCollection.value) return

  const selectedIds = new Set(state.selectedRowIds)
  const deletedCount = selectedIds.size
  if (!deletedCount) return

  selectedCollection.value.items = selectedCollection.value.items.filter(
    (item) => !selectedIds.has(item.id),
  )
  state.selectedRowIds = []
  statusMessage.value = `${deletedCount}개 항목을 목록에서 삭제했습니다.`
}

// 개별 체크박스와 헤더 전체 선택 체크박스의 상태를 갱신합니다.
function toggleRowSelection(itemId) {
  const selectedIds = state.selectedRowIds
  state.selectedRowIds = selectedIds.includes(itemId)
    ? selectedIds.filter((id) => id !== itemId)
    : [...selectedIds, itemId]
}

function toggleAllRows() {
  if (!selectedCollection.value) return

  state.selectedRowIds = allRowsSelected.value
    ? []
    : selectedCollection.value.items.map((item) => item.id)
}
</script>

<template>
  <section class="management-layout" :aria-label="`${collectionLabel} 선택 및 관리`">
    <!-- 좌측 목록과 입력 폼은 스크롤 영역 안에 함께 배치합니다. -->
    <aside class="collection-panel" :aria-label="`${collectionLabel} 목록`">
      <div class="collection-heading">
        <h2>{{ collectionLabel }}</h2>
        <v-btn
          ref="collectionCreateButton"
          :aria-label="`${collectionLabel} 목록 만들기`"
          icon="mdi-plus"
          size="small"
          variant="tonal"
          @click="openCollectionForm('create')"
        />
      </div>

      <div class="collection-scroll">
        <ul class="collection-list">
          <li
            v-for="collection in state.collections"
            :key="collection.id"
            class="collection-row"
            :class="{ 'collection-row--active': collection.id === state.selectedCollectionId }"
          >
            <button
              class="collection-select"
              :aria-pressed="collection.id === state.selectedCollectionId"
              @click="selectCollection(collection.id)"
            >
              <v-icon :icon="collectionIcon" size="small" />
              <span>{{ collection.name }}</span>
            </button>
            <v-menu location="bottom end">
              <template #activator="{ props: menuProps }">
                <v-btn
                  v-bind="menuProps"
                  :aria-label="`${collection.name} 설정`"
                  class="collection-settings"
                  icon="mdi-cog-outline"
                  size="x-small"
                  variant="text"
                  @click.stop
                />
              </template>
              <v-list density="compact">
                <v-list-item
                  prepend-icon="mdi-pencil-outline"
                  title="이름 변경"
                  @click="openCollectionForm('rename', collection)"
                />
                <v-list-item
                  prepend-icon="mdi-delete-outline"
                  title="목록 삭제"
                  @click="deleteCollection(collection)"
                />
              </v-list>
            </v-menu>
          </li>
        </ul>

        <form v-if="collectionFormOpen" class="collection-form" @submit.prevent="saveCollection">
          <v-text-field
            ref="collectionNameInput"
            v-model="collectionName"
            :aria-label="
              collectionFormMode === 'rename'
                ? `${collectionLabel} 이름 변경`
                : `새 ${collectionLabel} 이름`
            "
            aria-describedby="meeting-room-collection-form-help"
            aria-keyshortcuts="Enter"
            density="compact"
            hide-details
            :placeholder="
              collectionFormMode === 'rename' ? `${collectionLabel} 이름` : createPlaceholder
            "
            required
            variant="outlined"
          />
          <span id="meeting-room-collection-form-help" class="sr-only">
            이름을 입력한 뒤 Enter 키를 누르면 저장됩니다.
          </span>
        </form>
      </div>
    </aside>

    <!-- 오른쪽 도구 모음과 테이블은 현재 선택된 목록을 기준으로 표시합니다. -->
    <section class="list-panel" :aria-label="`${itemLabel} 선택 및 결과`">
      <div class="toolbar">
        <v-btn
          color="error"
          :disabled="deleteDisabled"
          prepend-icon="mdi-delete-outline"
          variant="tonal"
          @click="deleteSelectedRows"
        >
          삭제
        </v-btn>

        <v-text-field
          v-if="searchMode === 'dialog'"
          :model-value="''"
          :aria-label="searchLabel"
          class="toolbar-search"
          density="comfortable"
          hide-details
          :placeholder="searchPlaceholder"
          prepend-inner-icon="mdi-magnify"
          readonly
          variant="outlined"
          @click="openPicker('search')"
          @keydown.enter="openPicker('search')"
          @keydown.space.prevent="openPicker('search')"
        />

        <v-autocomplete
          v-else
          v-model:search="searchQuery"
          v-model:menu="searchMenuOpen"
          :model-value="null"
          :aria-label="searchLabel"
          class="toolbar-search"
          clearable
          density="comfortable"
          hide-details
          item-title="title"
          item-value="id"
          :items="searchResults"
          menu-icon="mdi-magnify"
          :menu-props="{ location: 'bottom', offset: 4 }"
          no-filter
          no-data-text="검색 결과가 없습니다."
          :placeholder="searchPlaceholder"
          return-object
          variant="outlined"
          @update:model-value="addSearchResult"
        />

        <v-btn prepend-icon="mdi-plus" variant="outlined" @click="openPicker('add')"> 추가 </v-btn>
      </div>

      <div class="table-heading">
        <h2>{{ selectedCollection?.name ?? `${collectionLabel}을(를) 선택해 주세요` }}</h2>
        <span class="row-count">
          {{ selectedCollection?.items.length ?? 0 }}{{ countSuffix }}
        </span>
      </div>

      <div v-if="selectedCollection" class="table-scroll">
        <v-table hover>
          <caption class="sr-only">
            {{
              tableLabel
            }}:
            {{
              selectedCollection.name
            }}
          </caption>
          <thead>
            <tr>
              <th class="checkbox-column" scope="col">
                <v-checkbox
                  :model-value="allRowsSelected"
                  :indeterminate="someRowsSelected"
                  :disabled="!selectedCollection.items.length"
                  aria-label="전체 항목 선택"
                  hide-details
                  @update:model-value="toggleAllRows"
                />
              </th>
              <th v-for="header in tableHeaders" :key="header.key" scope="col">
                {{ header.title }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in selectedCollection.items" :key="item.id">
              <td>
                <v-checkbox
                  :model-value="state.selectedRowIds.includes(item.id)"
                  :aria-label="`${item.title} 선택`"
                  hide-details
                  @update:model-value="toggleRowSelection(item.id)"
                />
              </td>
              <th scope="row">{{ item.title }}</th>
              <td>{{ item.category }}</td>
              <td>{{ item.detail }}</td>
            </tr>
            <tr v-if="selectedCollection.items.length === 0">
              <td class="empty-cell" :colspan="tableHeaders.length + 1">
                추가 버튼을 눌러 {{ itemLabel }}을(를) 목록에 추가하세요.
              </td>
            </tr>
          </tbody>
        </v-table>
      </div>
      <div v-else class="empty-panel">왼쪽에서 목록을 만들거나 선택해 주세요.</div>
    </section>

    <p class="sr-only" aria-live="polite" role="status">{{ statusMessage }}</p>

    <!-- 접근성 트리에서 다이얼로그 제목과 연결해 목적을 명확히 합니다. -->
    <v-dialog v-model="pickerOpen" max-width="560" :aria-labelledby="pickerTitleId">
      <v-card>
        <v-card-title :id="pickerTitleId" class="picker-title">
          {{ pickerMode === 'search' ? `${itemLabel} 검색` : `${itemLabel} 추가` }}
        </v-card-title>
        <v-card-text>
          <v-text-field
            v-model="pickerQuery"
            autofocus
            aria-label="항목 검색"
            clearable
            density="comfortable"
            hide-details
            placeholder="이름, 분류, 설명 검색"
            prepend-inner-icon="mdi-magnify"
            variant="outlined"
          />
          <v-list
            v-if="pickerItems.length"
            aria-label="검색 또는 추가 가능한 항목"
            class="picker-results"
          >
            <v-list-item v-for="item in pickerItems" :key="item.id">
              <template #title>{{ item.title }}</template>
              <template #subtitle>{{ item.category }} · {{ item.detail }}</template>
              <template #append>
                <v-btn
                  :aria-label="`${item.title} 목록에 추가`"
                  size="small"
                  variant="tonal"
                  @click="addPickerItem(item)"
                >
                  추가
                </v-btn>
              </template>
            </v-list-item>
          </v-list>
          <p v-else class="empty-picker" role="status">
            {{
              selectedCollection
                ? '검색 결과가 없거나 이미 목록에 추가된 항목입니다.'
                : '먼저 왼쪽에서 목록을 선택해 주세요.'
            }}
          </p>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="pickerOpen = false">닫기</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </section>
</template>

<style scoped>
/* 퍼블 미리보기에서는 큰 화면은 2열, 좁은 화면은 위아래로 배치합니다. */
.management-layout {
  display: grid;
  grid-template-columns: minmax(230px, 290px) minmax(0, 1fr);
  min-height: 560px;
  overflow: hidden;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.14);
  border-radius: 12px;
}

.collection-panel {
  display: flex;
  min-height: 0;
  flex-direction: column;
  padding: 18px 12px 12px;
  border-inline-end: 1px solid rgba(var(--v-theme-on-surface), 0.12);
  background: rgba(var(--v-theme-on-surface), 0.025);
}

.collection-heading,
.table-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.collection-heading {
  padding: 0 8px 12px;
}

.collection-heading h2,
.table-heading h2 {
  overflow: hidden;
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.collection-scroll {
  min-height: 0;
  flex: 1;
  overflow-y: auto;
}

.collection-list {
  display: grid;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.collection-row {
  display: flex;
  min-height: 44px;
  align-items: center;
  border-radius: 8px;
}

.collection-row:hover,
.collection-row:focus-within,
.collection-row--active {
  background: rgba(var(--v-theme-primary), 0.09);
}

.collection-select {
  display: flex;
  min-width: 0;
  min-height: 44px;
  flex: 1;
  align-items: center;
  gap: 10px;
  padding: 0 10px;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
}

.collection-select span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.collection-select:focus-visible {
  border-radius: 8px;
  outline: 2px solid rgba(var(--v-theme-primary), 0.9);
  outline-offset: -2px;
}

.collection-settings {
  margin-inline-end: 4px;
  opacity: 0;
}

.collection-row:hover .collection-settings,
.collection-row:focus-within .collection-settings {
  opacity: 1;
}

.collection-form {
  padding: 8px 4px 4px;
  border-top: 1px solid rgba(var(--v-theme-on-surface), 0.12);
}

.list-panel {
  display: flex;
  min-width: 0;
  flex-direction: column;
  padding: 20px;
}

.toolbar {
  display: grid;
  grid-template-columns: auto minmax(180px, 1fr) auto;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.toolbar-search {
  min-width: 0;
}

.table-heading {
  margin-bottom: 12px;
}

.row-count {
  flex: none;
  color: rgba(var(--v-theme-on-surface), 0.68);
  font-size: 0.875rem;
}

.table-scroll {
  overflow-x: auto;
}

.table-scroll :deep(table) {
  min-width: 620px;
}

.table-scroll :deep(thead th) {
  white-space: nowrap;
}

.checkbox-column {
  width: 64px;
}

.empty-cell,
.empty-panel,
.empty-picker {
  color: rgba(var(--v-theme-on-surface), 0.68);
  text-align: center;
}

.empty-cell {
  height: 140px !important;
}

.empty-panel {
  display: grid;
  min-height: 180px;
  flex: 1;
  place-items: center;
}

.picker-title {
  padding: 24px 24px 12px;
  font-size: 1.2rem;
  font-weight: 700;
}

.picker-results {
  max-height: 380px;
  margin-top: 12px;
  overflow-y: auto;
}

.empty-picker {
  padding: 28px 8px 12px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  clip-path: inset(50%);
}

@media (max-width: 800px) {
  .management-layout {
    grid-template-columns: 1fr;
  }

  .collection-panel {
    min-height: 280px;
    border-inline-end: 0;
    border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.12);
  }

  .collection-scroll {
    max-height: 190px;
  }
}

@media (max-width: 560px) {
  .list-panel {
    padding: 16px 12px;
  }

  .toolbar {
    grid-template-columns: 1fr 1fr;
  }

  .toolbar-search {
    grid-row: 1;
    grid-column: 1 / -1;
  }

  .collection-settings {
    opacity: 1;
  }
}
</style>
