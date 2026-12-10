<script setup>
import { ref } from 'vue'
import PageIntro from '../components/PageIntro.vue'
import LibraryTabContent from '../components/tree-search-table-2/LibraryTabContent.vue'
import RequestsTabContent from '../components/tree-search-table-2/RequestsTabContent.vue'

defineOptions({ name: 'PageTreeSearchTableView2' })

const activeTab = ref('library')
</script>

<template>
  <v-container class="tree-search-page py-8 py-md-12">
    <PageIntro
      description="각 탭의 컴포넌트 파일 안에 트리 검색과 선택 목록 기능을 직접 구성한 예제입니다."
      eyebrow="TREE · SEARCH · TABLE · DIRECT"
      title="탭별 콘텐츠를 각각 구현한 화면"
    />

    <v-tabs
      v-model="activeTab"
      aria-label="항목 유형 선택"
      class="content-tabs"
      color="primary"
      show-arrows
    >
      <v-tab id="tab2-library" aria-controls="panel2-library" value="library">공통 자료</v-tab>
      <v-tab id="tab2-requests" aria-controls="panel2-requests" value="requests">운영 요청</v-tab>
    </v-tabs>

    <v-tabs-window v-model="activeTab">
      <v-tabs-window-item value="library">
        <section
          id="panel2-library"
          aria-labelledby="tab2-library"
          class="tab-panel"
          role="tabpanel"
          tabindex="0"
        >
          <LibraryTabContent :active="activeTab === 'library'" />
        </section>
      </v-tabs-window-item>

      <v-tabs-window-item value="requests">
        <section
          id="panel2-requests"
          aria-labelledby="tab2-requests"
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
