<script setup>
import { ref } from 'vue'
import PageIntro from '../components/PageIntro.vue'
import LibraryTabContent from '../components/tree-search-table-2/LibraryTabContent.vue'
import RequestsTabContent from '../components/tree-search-table-2/RequestsTabContent.vue'

defineOptions({ name: 'PageTreeSearchTableView2' })

// 선택된 탭의 value입니다. 위쪽 버튼과 아래쪽 슬라이드 영역이 이 값을 함께 사용합니다.
const activeTab = ref('library')
</script>

<template>
  <v-container class="tree-search-page py-8 py-md-12">
    <!-- 1단계: 이 페이지는 각 탭 파일에 콘텐츠 구현을 직접 넣은 버전임을 설명합니다. -->
    <PageIntro
      description="각 탭의 컴포넌트 파일 안에 트리 검색과 선택 목록 기능을 직접 구성한 예제입니다."
      eyebrow="TREE · SEARCH · TABLE · DIRECT"
      title="탭별 콘텐츠를 각각 구현한 화면"
    />

    <!-- 2단계: 두 탭을 명시적으로 작성했습니다. value는 아래 window item과 일치해야 합니다.
         id/aria-controls는 탭 버튼과 대응하는 콘텐츠 영역을 보조기술에 연결합니다. -->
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

    <!-- 3단계: 탭 값이 바뀌면 Vuetify가 좌우 슬라이드 전환을 처리합니다.
         탭별 구현은 각각 다른 파일에서 가져오지만, 부모는 선택 상태와 전환만 관리합니다. -->
    <v-tabs-window v-model="activeTab">
      <v-tabs-window-item value="library">
        <!-- 이 id는 위 탭의 aria-controls와 연결됩니다.
             active는 상태 메시지를 정리하기 위한 값이고, 화면 표시/전환은 window가 담당합니다. -->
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
        <!-- 운영 요청은 별도 파일의 자체 상태와 로직으로 동작합니다. -->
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
/* 콘텐츠 폭을 제한해 큰 모니터에서도 행의 길이가 과도하게 늘어나지 않게 합니다. */
.tree-search-page {
  max-width: 1240px;
}

/* 페이지 소개와 탭 사이에 일정한 간격을 둡니다. */
.content-tabs {
  margin-bottom: 16px;
}
</style>
