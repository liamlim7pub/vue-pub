<script setup>
import { ref } from 'vue'
import PageIntro from '../components/PageIntro.vue'
import LibraryTabContent from '../components/tree-search-table/LibraryTabContent.vue'
import RequestsTabContent from '../components/tree-search-table/RequestsTabContent.vue'

defineOptions({ name: 'PageTreeSearchTableView' })

const activeTab = ref('library')
</script>

<template>
  <v-container class="tree-search-page py-8 py-md-12">
    <PageIntro
      description="왼쪽 메뉴 트리에서 분류를 고르고, 검색 결과나 항목 팝업에서 선택한 자료를 오른쪽 목록에 추가할 수 있습니다."
      eyebrow="TREE · SEARCH · TABLE"
      title="분류별 항목을 검색하고 선택 목록으로 관리하는 화면"
    />

    <v-tabs
      v-model="activeTab"
      aria-label="항목 유형 선택"
      class="content-tabs"
      color="primary"
      show-arrows
    >
      <v-tab id="tab-library" aria-controls="panel-library" value="library">공통 자료</v-tab>
      <v-tab id="tab-requests" aria-controls="panel-requests" value="requests">운영 요청</v-tab>
    </v-tabs>

    <v-tabs-window v-model="activeTab">
      <v-tabs-window-item value="library">
        <section
          id="panel-library"
          aria-labelledby="tab-library"
          class="tab-panel"
          role="tabpanel"
          tabindex="0"
        >
          <LibraryTabContent :active="activeTab === 'library'" />
        </section>
      </v-tabs-window-item>

      <v-tabs-window-item value="requests">
        <section
          id="panel-requests"
          aria-labelledby="tab-requests"
          class="tab-panel"
          role="tabpanel"
          tabindex="0"
        >
          <RequestsTabContent :active="activeTab === 'requests'" />
        </section>
      </v-tabs-window-item>
    </v-tabs-window>
  </v-container>
</template>

<style scoped>
.tree-search-page {
  max-width: 1240px;
}

.content-tabs {
  margin-bottom: 16px;
}
</style>
