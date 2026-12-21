<script setup>
import { ref } from 'vue'
import { MOCK_LANGUAGE_OPTIONS } from '../../mocks/meetingAttendance.js'

defineProps({
  pageTitle: {
    type: String,
    required: true,
  },
  pageHeadingVisible: {
    type: Boolean,
    default: false,
  },
})

const selectedLanguage = ref('한국어')
</script>

<template>
  <div class="page-shell">
    <h1 class="sr-only">{{ pageTitle }}</h1>

    <header class="brand-header">
      <a class="brand" href="/">
        <span class="brand__logo" aria-hidden="true"></span>
        <span class="sr-only">Vue Pub 홈</span>
      </a>
    </header>

    <slot name="page-heading" />

    <slot name="subheader" />

    <!-- 상단 슬롯이 있으면 스크롤 영역 높이를 줄이고, scroll-content 미지정 시 기본 래퍼를 사용합니다. -->
    <main
      class="content-scroll"
      :class="{
        'content-scroll--with-pre-content': $slots.subheader || pageHeadingVisible,
      }"
    >
      <slot name="scroll-content">
        <div class="content-area">
          <slot />
        </div>
      </slot>
    </main>

    <footer class="select-footer">
      <v-select
        v-model="selectedLanguage"
        class="select-footer__select"
        :items="MOCK_LANGUAGE_OPTIONS"
        label="언어 선택"
        variant="outlined"
        hide-details
      />
    </footer>
  </div>
</template>

<style scoped>
.page-shell {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 360px;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.brand-header {
  display: flex;
  flex: 0 0 88px;
  align-items: center;
  justify-content: center;
}

.brand {
  display: inline-flex;
}

.brand__logo {
  width: 37px;
  height: 36px;
  background: url('../../assets/vue.svg') center / contain no-repeat;
}

.content-scroll {
  box-sizing: border-box;
  flex: 0 0 auto;
  width: 100%;
  max-width: 768px;
  min-height: 400px;
  max-height: calc(100dvh - 160px);
  margin-inline: auto;
  overflow-y: auto;
  overscroll-behavior-y: contain;
}

.content-scroll--with-pre-content {
  max-height: calc(100dvh - 216px);
}

.content-area {
  box-sizing: border-box;
  width: 100%;
  min-width: 360px;
  max-width: 768px;
  min-height: 400px;
  margin-inline: auto;
  padding: 24px;
  text-align: center;
}

.select-footer {
  box-sizing: border-box;
  display: flex;
  flex: 0 0 auto;
  min-height: 72px;
  align-items: center;
  justify-content: center;
  padding: 8px 24px;
  border-top: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

.select-footer__select {
  width: 100%;
  max-width: 480px;
}

@media (max-height: 559px) {
  .content-scroll {
    height: calc(100dvh - 160px);
    min-height: 0;
    max-height: none;
  }
}

@media (max-height: 615px) {
  .content-scroll--with-pre-content {
    height: calc(100dvh - 216px);
    min-height: 0;
    max-height: none;
  }
}
</style>
