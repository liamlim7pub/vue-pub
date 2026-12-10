<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'

const props = defineProps({
  active: {
    type: Boolean,
    required: true,
  },
  catalog: {
    type: Object,
    required: true,
  },
})

const isPickerOpen = ref(false)
const statusMessage = ref('')
const tabState = reactive({
  activatedTreeIds: [props.catalog.rootId],
  categoryId: null,
  searchQuery: '',
  searchMenuOpen: false,
  rows: [],
  selectedIds: [],
})

const searchResults = computed(() => {
  const query = tabState.searchQuery.trim().toLocaleLowerCase('ko-KR')
  if (!query) return []

  return props.catalog.items.filter((item) => {
    const matchesCategory = !tabState.categoryId || item.categoryId === tabState.categoryId
    const matchesQuery = `${item.title} ${item.category} ${item.summary}`
      .toLocaleLowerCase('ko-KR')
      .includes(query)
    const isAlreadyAdded = tabState.rows.some((row) => row.id === item.id)
    return matchesCategory && matchesQuery && !isAlreadyAdded
  })
})

const popupItems = computed(() =>
  props.catalog.items.filter(
    (item) => !tabState.categoryId || item.categoryId === tabState.categoryId,
  ),
)

function clearStatusMessage() {
  statusMessage.value = ''
}

watch(() => props.active, clearStatusMessage)

function updateTreeSelection(activatedTreeIds) {
  const selectedId = activatedTreeIds[activatedTreeIds.length - 1] ?? props.catalog.rootId
  const isRootSelected = selectedId === props.catalog.rootId

  tabState.activatedTreeIds = [selectedId]
  tabState.categoryId = isRootSelected ? null : selectedId
}

function addItem(item) {
  if (tabState.rows.some((row) => row.id === item.id)) return

  tabState.rows.push(item)
  statusMessage.value = `${item.title} 항목을 목록에 추가했습니다.`
}

function addSearchResult(item) {
  if (!item || typeof item !== 'object') return

  addItem(item)
  nextTick(() => {
    tabState.searchQuery = ''
  })
}

function deleteSelectedRows() {
  const selectedIds = new Set(tabState.selectedIds)
  const deletedCount = selectedIds.size
  if (!deletedCount) return

  tabState.rows = tabState.rows.filter((row) => !selectedIds.has(row.id))
  tabState.selectedIds = []
  statusMessage.value = `${deletedCount}개 항목을 목록에서 삭제했습니다.`
}

function isItemAdded(itemId) {
  return tabState.rows.some((row) => row.id === itemId)
}
</script>

<template>
  <div class="workspace">
    <nav :aria-label="`${props.catalog.label} 메뉴 트리`" class="tree-panel">
      <h2 class="panel-title">분류</h2>
      <v-treeview
        :activated="tabState.activatedTreeIds"
        activatable
        class="catalog-tree"
        density="compact"
        :items="props.catalog.treeItems"
        item-children="children"
        item-title="title"
        item-value="id"
        open-all
        @update:activated="updateTreeSelection"
      />
    </nav>

    <section aria-label="항목 검색과 선택 목록" class="results-panel">
      <div class="toolbar">
        <v-btn
          color="error"
          :disabled="tabState.selectedIds.length === 0"
          prepend-icon="mdi-delete-outline"
          rounded="lg"
          variant="tonal"
          @click="deleteSelectedRows"
        >
          선택 항목 삭제
        </v-btn>

        <v-autocomplete
          v-model:search="tabState.searchQuery"
          v-model:menu="tabState.searchMenuOpen"
          :model-value="null"
          aria-label="항목 검색"
          class="item-search"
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
          placeholder="항목명, 분류, 설명 검색"
          return-object
          variant="outlined"
          @update:model-value="addSearchResult"
        />

        <v-dialog v-model="isPickerOpen" aria-labelledby="picker-dialog-title" max-width="640">
          <template #activator="{ props: activatorProps }">
            <v-btn
              v-bind="activatorProps"
              prepend-icon="mdi-open-in-new"
              rounded="lg"
              variant="outlined"
            >
              항목 팝업
            </v-btn>
          </template>

          <v-card rounded="xl">
            <v-card-text class="picker-content">
              <h2 id="picker-dialog-title" class="text-h6 font-weight-bold">
                {{ props.catalog.label }}에서 항목 선택
              </h2>
              <p class="text-body-2 text-medium-emphasis">
                선택한 항목은 현재 탭의 테이블 목록에 추가됩니다.
              </p>

              <v-list
                v-if="popupItems.length"
                aria-label="추가 가능한 항목 목록"
                class="picker-list"
                lines="two"
              >
                <v-list-item v-for="item in popupItems" :key="item.id">
                  <template #title>{{ item.title }}</template>
                  <template #subtitle>{{ item.category }} · {{ item.summary }}</template>
                  <template #append>
                    <v-btn
                      :aria-label="`${item.title} ${isItemAdded(item.id) ? '이미 추가됨' : '목록에 추가'}`"
                      :disabled="isItemAdded(item.id)"
                      size="small"
                      variant="tonal"
                      @click="addItem(item)"
                    >
                      {{ isItemAdded(item.id) ? '추가됨' : '추가' }}
                    </v-btn>
                  </template>
                </v-list-item>
              </v-list>
              <p v-else class="empty-message" role="status">이 분류에 추가할 항목이 없습니다.</p>
            </v-card-text>

            <v-card-actions class="picker-actions">
              <v-spacer />
              <v-btn rounded="lg" variant="text" @click="isPickerOpen = false">닫기</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </div>

      <p class="sr-only" aria-live="polite" role="status">{{ statusMessage }}</p>

      <div class="table-panel">
        <div class="table-heading">
          <h2 class="panel-title">선택 목록</h2>
          <span class="row-count" aria-live="polite" role="status">
            {{ tabState.rows.length }}개 항목
          </span>
        </div>

        <div class="table-scroll">
          <v-table class="selected-table" hover>
            <caption class="sr-only">
              선택한 항목의 이름, 분류, 설명과 수정일 목록
            </caption>
            <thead>
              <tr>
                <th scope="col">선택</th>
                <th scope="col">항목명</th>
                <th scope="col">분류</th>
                <th scope="col">설명</th>
                <th scope="col">수정일</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="item in tabState.rows"
                :key="item.id"
                :class="{ 'selected-row': tabState.selectedIds.includes(item.id) }"
              >
                <td class="selection-cell">
                  <v-checkbox
                    v-model="tabState.selectedIds"
                    hide-details
                    :aria-label="`${item.title} 선택`"
                    :value="item.id"
                  />
                </td>
                <th class="item-title" scope="row">{{ item.title }}</th>
                <td>{{ item.category }}</td>
                <td>{{ item.summary }}</td>
                <td>{{ item.updatedAt }}</td>
              </tr>
              <tr v-if="tabState.rows.length === 0">
                <td class="table-empty" colspan="5">
                  검색하거나 팝업에서 항목을 선택하면 이곳에 표시됩니다.
                </td>
              </tr>
            </tbody>
          </v-table>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.workspace {
  display: grid;
  grid-template-columns: minmax(210px, 270px) minmax(0, 1fr);
  min-height: 520px;
  overflow: hidden;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.14);
  border-radius: 12px;
}

.tree-panel {
  padding: 20px 12px;
  border-inline-end: 1px solid rgba(var(--v-theme-on-surface), 0.12);
  background: rgba(var(--v-theme-on-surface), 0.025);
}

.panel-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
}

.catalog-tree {
  max-height: 460px;
  margin-top: 12px;
  overflow-y: auto;
}

.results-panel {
  min-width: 0;
  padding: 20px;
}

.toolbar {
  display: grid;
  grid-template-columns: auto minmax(220px, 1fr) auto;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.item-search {
  min-width: 0;
}

.table-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.row-count {
  color: rgba(var(--v-theme-on-surface), 0.68);
  font-size: 0.875rem;
}

.table-scroll {
  overflow-x: auto;
}

.selected-table :deep(table) {
  min-width: 700px;
}

.selected-table :deep(thead th) {
  white-space: nowrap;
}

.selected-table :deep(tbody td),
.selected-table :deep(tbody th) {
  height: 60px;
}

.selected-table :deep(.selected-row) {
  background: rgba(var(--v-theme-primary), 0.08);
}

.selection-cell {
  width: 64px;
}

.item-title {
  min-width: 180px;
  text-align: left;
}

.table-empty {
  height: 140px !important;
  color: rgba(var(--v-theme-on-surface), 0.68);
  text-align: center;
}

.picker-content {
  padding: 24px;
}

.picker-content > p {
  margin-top: 8px;
}

.picker-list {
  max-height: 420px;
  overflow-y: auto;
}

.picker-actions {
  padding: 8px 24px 20px;
}

.empty-message {
  padding: 20px 0;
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
  .workspace {
    grid-template-columns: 1fr;
  }

  .tree-panel {
    border-inline-end: 0;
    border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.12);
  }

  .catalog-tree {
    max-height: 240px;
  }

  .toolbar {
    grid-template-columns: 1fr 1fr;
  }

  .item-search {
    grid-row: 1;
    grid-column: 1 / -1;
  }
}

@media (max-width: 520px) {
  .results-panel {
    padding: 16px 12px;
  }

  .toolbar {
    grid-template-columns: 1fr;
  }

  .item-search {
    grid-row: auto;
  }
}
</style>
