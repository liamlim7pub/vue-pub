<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'

// 부모는 탭 종류에 맞는 카탈로그와 현재 탭인지 여부만 전달합니다.
// 목록과 검색 상태는 이 컴포넌트 인스턴스 안에서 따로 관리합니다.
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
// 트리 선택, 검색어, 테이블 행은 한 탭의 화면 상태입니다.
// 다른 탭과 공유하지 않으므로 탭을 오가도 각 목록이 섞이지 않습니다.
const tabState = reactive({
  activatedTreeIds: [props.catalog.rootId],
  categoryId: null,
  searchQuery: '',
  searchMenuOpen: false,
  rows: [],
  selectedIds: [],
})

// 검색어와 선택된 분류를 기준으로 자료를 찾습니다.
// 이미 테이블에 들어간 자료는 검색 결과에서 제외해 중복 추가를 줄입니다.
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

// 팝업에도 현재 분류에 속한 항목만 보여 줍니다.
const popupItems = computed(() =>
  props.catalog.items.filter(
    (item) => !tabState.categoryId || item.categoryId === tabState.categoryId,
  ),
)

function clearStatusMessage() {
  statusMessage.value = ''
}

// 탭을 나가거나 다시 돌아올 때 오래된 안내 문구를 지웁니다.
// 검색·목록 데이터는 건드리지 않습니다.
watch(() => props.active, clearStatusMessage)

function updateTreeSelection(activatedTreeIds) {
  // Vuetify 트리는 활성화된 노드 id 목록을 전달합니다.
  // 루트 노드면 전체 자료, 하위 노드면 해당 분류로 검색 범위를 제한합니다.
  const selectedId = activatedTreeIds[activatedTreeIds.length - 1] ?? props.catalog.rootId
  const isRootSelected = selectedId === props.catalog.rootId

  tabState.activatedTreeIds = [selectedId]
  tabState.categoryId = isRootSelected ? null : selectedId
}

function addItem(item) {
  // 검색과 팝업 양쪽에서 호출되므로, 함수 안에서도 중복을 한 번 더 막습니다.
  if (tabState.rows.some((row) => row.id === item.id)) return

  tabState.rows.push(item)
  statusMessage.value = `${item.title} 항목을 목록에 추가했습니다.`
}

function addSearchResult(item) {
  if (!item || typeof item !== 'object') return

  addItem(item)
  // 자동완성 선택 처리가 끝난 다음 검색어를 지워야 선택한 제목이 입력란에 남지 않습니다.
  nextTick(() => {
    tabState.searchQuery = ''
  })
}

function deleteSelectedRows() {
  // 체크된 id만 남겨 두고 나머지 행을 새 배열로 만듭니다.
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
    <!-- 왼쪽 분류 트리: 활성화된 분류는 검색과 팝업의 결과 범위를 함께 좁힙니다. -->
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
      <!-- 작업 순서: 기존 선택 삭제 → 이름/분류/설명 검색 → 전체 항목 팝업 추가가 가능합니다. -->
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

        <!-- 선택값은 테이블로 옮긴 뒤 비우므로 model-value는 null로 고정하고 검색어만 별도 관리합니다. -->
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

        <!-- 팝업은 현재 분류의 항목을 보여 주며, 이미 추가된 행은 버튼을 비활성화합니다. -->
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

      <!-- 동적으로 추가/삭제된 결과를 스크린리더에도 알립니다. -->
      <p class="sr-only" aria-live="polite" role="status">{{ statusMessage }}</p>

      <!-- 테이블 작업 순서: 행 체크 → 상단 삭제 버튼으로 선택 행을 한 번에 제거합니다. -->
      <div class="table-panel">
        <div class="table-heading">
          <h2 class="panel-title">선택 목록</h2>
          <span class="row-count" aria-live="polite" role="status">
            {{ tabState.rows.length }}개 항목
          </span>
        </div>

        <div class="table-scroll">
          <!-- caption은 표의 목적을 설명하고, scope는 제목 셀과 데이터의 관계를 알려 줍니다.
               체크박스 값은 selectedIds에 저장되어 삭제할 행을 결정합니다. -->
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
                <!-- 빈 상태도 표 구조를 유지해 화면의 다음 작업을 안내합니다. -->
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
/* 좌측 트리와 우측 작업 영역을 나란히 배치합니다. */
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
  /* 태블릿 이하에서는 트리를 위로 옮기고 검색 도구를 두 줄로 배치합니다. */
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
  /* 휴대폰 폭에서는 버튼과 검색 입력을 한 열로 쌓아 가로 넘침을 막습니다. */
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
