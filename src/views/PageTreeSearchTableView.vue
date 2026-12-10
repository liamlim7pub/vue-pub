<script setup>
import { ref } from 'vue'
import PageIntro from '../components/PageIntro.vue'
import LibraryTabContent from '../components/tree-search-table/LibraryTabContent.vue'
import RequestsTabContent from '../components/tree-search-table/RequestsTabContent.vue'

defineOptions({ name: 'PageTreeSearchTableView' })

// 두 탭 중 현재 선택된 값입니다. v-tabs와 v-tabs-window가 같은 값을 공유하므로
// 탭을 누르면 해당 value를 가진 화면이 활성화됩니다.
const activeTab = ref('library')
</script>

<template>
  <v-container class="tree-search-page py-8 py-md-12">
    <!-- 1단계: 페이지의 목적을 먼저 알려주는 공통 소개 영역입니다. -->
    <PageIntro
      description="왼쪽 메뉴 트리에서 분류를 고르고, 검색 결과나 항목 팝업에서 선택한 자료를 오른쪽 목록에 추가할 수 있습니다."
      eyebrow="TREE · SEARCH · TABLE"
      title="분류별 항목을 검색하고 선택 목록으로 관리하는 화면"
    />

    <!-- 2단계: 탭 버튼입니다. 각 value는 아래 v-tabs-window-item 값과 반드시 같아야 합니다.
         id와 aria-controls는 키보드/스크린리더 사용자가 탭과 콘텐츠 관계를 알도록 연결합니다. -->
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

    <!-- 3단계: Vuetify가 value에 맞는 탭 패널을 슬라이드 전환합니다.
         두 컴포넌트는 정적으로 import되며, 실제 표시 전환은 이 window가 담당합니다. -->
    <v-tabs-window v-model="activeTab">
      <v-tabs-window-item value="library">
        <!-- 탭 id/aria-labelledby 연결은 탭마다 고유해야 합니다.
             active는 콘텐츠 내부의 이전 안내 메시지만 정리하며, 목록 상태는 초기화하지 않습니다. -->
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
        <!-- 공통 자료 탭과 같은 틀을 쓰되, 별도 컴포넌트가 운영 요청의 데이터를 관리합니다. -->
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
/* 페이지 소개와 탭 화면의 최대 폭을 제한해 넓은 화면에서도 읽기 편하게 유지합니다. */
.tree-search-page {
  max-width: 1240px;
}

/* 제목/소개와 탭 버튼이 너무 붙지 않도록 간격을 둡니다. */
.content-tabs {
  margin-bottom: 16px;
}
</style>
