<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'

const props = defineProps({
  active: {
    type: Boolean,
    required: true,
  },
  collectionIcon: {
    type: String,
    required: true,
  },
  collectionLabel: {
    type: String,
    required: true,
  },
  countSuffix: {
    type: String,
    required: true,
  },
  createPlaceholder: {
    type: String,
    required: true,
  },
  initialCollections: {
    type: Array,
    required: true,
  },
  itemLabel: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    required: true,
  },
  searchLabel: {
    type: String,
    required: true,
  },
  searchMode: {
    type: String,
    required: true,
    validator: (value) => ['dialog', 'autocomplete'].includes(value),
  },
  searchPlaceholder: {
    type: String,
    required: true,
  },
  tableHeaders: {
    type: Array,
    required: true,
  },
  tableLabel: {
    type: String,
    required: true,
  },
})

const state = reactive({
  collections: props.initialCollections.map((collection) => ({
    ...collection,
    items: [...collection.items],
  })),
  selectedCollectionId: props.initialCollections[0]?.id ?? null,
  selectedRowIds: [],
})

const collectionFormOpen = ref(false)
const collectionFormMode = ref('create')
const collectionFormTargetId = ref(null)
const collectionName = ref('')
const collectionNameInput = ref(null)
const pickerOpen = ref(false)
const pickerMode = ref('add')
const pickerQuery = ref('')
const searchQuery = ref('')
const searchMenuOpen = ref(false)
const statusMessage = ref('')

const selectedCollection = computed(
  () =>
    state.collections.find((collection) => collection.id === state.selectedCollectionId) ?? null,
)

const collectionFormLabel = computed(() =>
  collectionFormMode.value === 'rename'
    ? `${props.collectionLabel} 이름 변경`
    : `새 ${props.collectionLabel} 이름`,
)

const pickerDialogTitle = computed(() =>
  pickerMode.value === 'search' ? `${props.itemLabel} 검색` : `${props.itemLabel} 추가`,
)

const searchResults = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase('ko-KR')
  if (!query || !selectedCollection.value) return []

  return props.items.filter((item) => {
    const matchesText = `${item.title} ${item.category} ${item.detail}`
      .toLocaleLowerCase('ko-KR')
      .includes(query)
    const isAlreadyAdded = selectedCollection.value.items.some((row) => row.id === item.id)
    return matchesText && !isAlreadyAdded
  })
})

const pickerItems = computed(() => {
  const query = pickerQuery.value.trim().toLocaleLowerCase('ko-KR')
  if (!selectedCollection.value) return []

  return props.items.filter((item) => {
    const matchesText =
      !query ||
      `${item.title} ${item.category} ${item.detail}`.toLocaleLowerCase('ko-KR').includes(query)
    const isAlreadyAdded = selectedCollection.value.items.some((row) => row.id === item.id)
    return matchesText && !isAlreadyAdded
  })
})

const deleteDisabled = computed(
  () => !selectedCollection.value || state.selectedRowIds.length === 0,
)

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

function selectCollection(collectionId) {
  state.selectedCollectionId = collectionId
  state.selectedRowIds = []
  statusMessage.value = ''
}

async function openCollectionForm(mode, collection = null) {
  collectionFormMode.value = mode
  collectionFormTargetId.value = collection?.id ?? null
  collectionName.value = mode === 'rename' ? collection.name : ''
  collectionFormOpen.value = true
  await nextTick()
  collectionNameInput.value?.focus()
}

function closeCollectionForm() {
  collectionFormOpen.value = false
  collectionFormTargetId.value = null
  collectionName.value = ''
}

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
      id: `${props.collectionLabel}-${Date.now()}`,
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
}

function openPicker(mode) {
  pickerMode.value = mode
  pickerQuery.value = ''
  pickerOpen.value = true
}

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

function addSearchResult(item) {
  if (!item || typeof item !== 'object') return

  addItem(item)
  nextTick(() => {
    searchQuery.value = ''
    searchMenuOpen.value = false
  })
}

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

function toggleRowSelection(itemId) {
  const selectedIds = state.selectedRowIds
  state.selectedRowIds = selectedIds.includes(itemId)
    ? selectedIds.filter((id) => id !== itemId)
    : [...selectedIds, itemId]
}
</script>

<template>
  <section class="management-layout" :aria-label="`${props.collectionLabel} 선택 및 관리`">
    <aside class="collection-panel" :aria-label="`${props.collectionLabel} 목록`">
      <div class="collection-heading">
        <h2>{{ props.collectionLabel }}</h2>
        <v-btn
          :aria-label="`${props.collectionLabel} 목록 만들기`"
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
              :aria-current="collection.id === state.selectedCollectionId ? 'page' : undefined"
              @click="selectCollection(collection.id)"
            >
              <v-icon :icon="props.collectionIcon" size="small" />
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
      </div>

      <form v-if="collectionFormOpen" class="collection-form" @submit.prevent="saveCollection">
        <v-text-field
          ref="collectionNameInput"
          v-model="collectionName"
          :aria-label="collectionFormLabel"
          density="compact"
          hide-details
          :placeholder="
            collectionFormMode === 'rename'
              ? `${props.collectionLabel} 이름`
              : props.createPlaceholder
          "
          variant="outlined"
        />
        <div class="collection-form-actions">
          <v-btn color="primary" size="small" type="submit">저장</v-btn>
          <v-btn size="small" variant="text" @click="closeCollectionForm">취소</v-btn>
        </div>
      </form>
    </aside>

    <section class="list-panel" :aria-label="`${props.itemLabel} 선택 및 결과`">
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
          v-if="props.searchMode === 'dialog'"
          :model-value="''"
          :aria-label="props.searchLabel"
          class="toolbar-search"
          density="comfortable"
          hide-details
          :placeholder="props.searchPlaceholder"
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
          :aria-label="props.searchLabel"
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
          :placeholder="props.searchPlaceholder"
          return-object
          variant="outlined"
          @update:model-value="addSearchResult"
        />

        <v-btn prepend-icon="mdi-plus" variant="outlined" @click="openPicker('add')"> 추가 </v-btn>
      </div>

      <div class="table-heading">
        <h2>{{ selectedCollection?.name ?? `${props.collectionLabel}을(를) 선택해 주세요` }}</h2>
        <span class="row-count">
          {{ selectedCollection?.items.length ?? 0 }}{{ props.countSuffix }}
        </span>
      </div>

      <div v-if="selectedCollection" class="table-scroll">
        <v-table hover>
          <caption class="sr-only">
            {{
              props.tableLabel
            }}:
            {{
              selectedCollection.name
            }}
          </caption>
          <thead>
            <tr>
              <th class="checkbox-column" scope="col">선택</th>
              <th v-for="header in props.tableHeaders" :key="header.key" scope="col">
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
              <td class="empty-cell" :colspan="props.tableHeaders.length + 1">
                추가 버튼을 눌러 {{ props.itemLabel }}을(를) 목록에 추가하세요.
              </td>
            </tr>
          </tbody>
        </v-table>
      </div>
      <div v-else class="empty-panel">왼쪽에서 목록을 만들거나 선택해 주세요.</div>
    </section>

    <p class="sr-only" aria-live="polite" role="status">{{ statusMessage }}</p>

    <v-dialog v-model="pickerOpen" max-width="560">
      <v-card>
        <v-card-title class="picker-title">{{ pickerDialogTitle }}</v-card-title>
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

.collection-settings {
  margin-inline-end: 4px;
  opacity: 0;
}

.collection-row:hover .collection-settings,
.collection-row:focus-within .collection-settings {
  opacity: 1;
}

.collection-form {
  display: grid;
  gap: 8px;
  padding: 12px 4px 0;
  border-top: 1px solid rgba(var(--v-theme-on-surface), 0.12);
}

.collection-form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 4px;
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
