<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <!-- 모든 페이지에서 재사용하는 상단 브랜드와 주요 이동 메뉴 -->
  <v-app-bar border="b" elevation="0">
    <v-container class="d-flex align-center py-0">
      <v-btn class="font-weight-bold" to="/" variant="text">
        <v-icon class="mr-2" icon="mdi-view-dashboard-outline" />
        Vue Pub
      </v-btn>

      <v-spacer />

      <v-btn :variant="route.name === 'home' ? 'tonal' : 'text'" to="/" exact> 홈 </v-btn>
      <v-btn :variant="route.name === 'board' ? 'tonal' : 'text'" to="/board"> 게시판 </v-btn>
      <v-btn :variant="route.name === 'test' ? 'tonal' : 'text'" to="/test"> 테스트 </v-btn>
      <v-btn :variant="route.name === 'test-deep' ? 'tonal' : 'text'" to="/test-deep">
        :deep()
      </v-btn>
      <v-menu>
        <template #activator="{ props }">
          <v-btn :variant="route.name?.startsWith('vuetify-') ? 'tonal' : 'text'" v-bind="props">
            Vuetify 예제
            <v-icon end icon="mdi-chevron-down" />
          </v-btn>
        </template>
        <v-list density="comfortable">
          <v-list-item
            :active="route.name === 'vuetify-native-html'"
            prepend-icon="mdi-language-html5"
            title="네이티브 HTML"
            to="/examples/native-html"
          />
          <v-list-item
            :active="route.name === 'vuetify-aria'"
            prepend-icon="mdi-human"
            title="ARIA 접근성"
            to="/examples/aria"
          />
          <v-list-item
            :active="route.name === 'vuetify-patterns'"
            prepend-icon="mdi-view-grid-outline"
            title="실무 패턴 모음"
            to="/examples/patterns"
          />
          <v-list-item
            :active="route.name === 'vuetify-board-list-toggle'"
            prepend-icon="mdi-format-list-bulleted"
            title="게시판 목록 표시 제어"
            to="/examples/board-list-toggle"
          />
          <v-list-item
            :active="route.name === 'vuetify-board-list-preview'"
            prepend-icon="mdi-view-list-outline"
            title="게시판 목록 퍼블 미리보기"
            to="/examples/board-list-preview"
          />
          <v-list-item
            :active="route.name === 'vuetify-board-list-preview-test'"
            prepend-icon="mdi-flask-outline"
            title="게시판 목록 computed 실험"
            to="/examples/board-list-preview-test"
          />
          <v-list-item
            :active="route.name === 'vuetify-board-list-preview-test-2'"
            prepend-icon="mdi-flask-outline"
            title="게시판 목록 실험 2"
            to="/examples/board-list-preview-test-2"
          />
          <v-list-item
            :active="route.name === 'vuetify-board-list-preview-test-3'"
            prepend-icon="mdi-flask-outline"
            title="게시판 목록 실험 3"
            to="/examples/board-list-preview-test-3"
          />
          <v-list-item
            :active="route.name?.startsWith('vuetify-list-workflow-')"
            prepend-icon="mdi-format-list-bulleted"
            title="목록 화면 단계별 제작"
            to="/examples/list-workflow/step-1"
          />
          <v-list-item
            :active="route.name === 'vuetify-accordion'"
            prepend-icon="mdi-view-agenda-outline"
            title="아코디언"
            to="/examples/accordion"
          />
          <v-list-item
            :active="route.name === 'vuetify-table'"
            prepend-icon="mdi-table"
            title="테이블"
            to="/examples/table"
          />
          <v-list-item
            :active="route.name === 'vuetify-form'"
            prepend-icon="mdi-form-select"
            title="입력 폼"
            to="/examples/form"
          />
          <v-list-item
            :active="route.name === 'vuetify-search-form'"
            prepend-icon="mdi-magnify"
            title="검색 자동완성"
            to="/examples/search-form"
          />
          <v-list-item
            :active="route.name === 'vuetify-checkbox-selection'"
            prepend-icon="mdi-checkbox-marked-outline"
            title="체크박스 선택"
            to="/examples/checkbox-selection"
          />
          <v-list-item
            :active="route.name === 'vuetify-checkbox-basic'"
            prepend-icon="mdi-checkbox-multiple-marked-outline"
            title="체크박스 기본"
            to="/examples/checkbox-basic"
          />
          <v-list-item
            :active="route.name === 'vuetify-form-field-layout'"
            prepend-icon="mdi-form-textbox"
            title="폼 필드 레이아웃"
            to="/examples/form-field-layout"
          />
          <v-list-item
            :active="route.name === 'vuetify-content-guide'"
            prepend-icon="mdi-text-box-check-outline"
            title="콘텐츠 안내 페이지"
            to="/examples/content-guide"
          />
          <v-list-item
            :active="route.name === 'vuetify-tree-search-table'"
            prepend-icon="mdi-file-tree-outline"
            title="트리 검색 목록"
            to="/examples/tree-search-table"
          />
          <v-list-item
            :active="route.name === 'vuetify-tree-search-table-2'"
            prepend-icon="mdi-file-tree-outline"
            title="트리 검색 목록 2"
            to="/examples/tree-search-table-2"
          />
          <v-list-item
            :active="route.name === 'vuetify-meeting-room-roster'"
            prepend-icon="mdi-video-account"
            title="영상회의실·참석자 관리"
            to="/examples/meeting-room-roster"
          />
          <v-list-item
            :active="route.name === 'vuetify-meeting-room-roster-2'"
            prepend-icon="mdi-video-account"
            title="영상회의실·참석자 관리 2"
            to="/examples/meeting-room-roster-2"
          />
        </v-list>
      </v-menu>
    </v-container>
  </v-app-bar>
</template>
