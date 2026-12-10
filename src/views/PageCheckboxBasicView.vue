<script setup>
import PageIntro from '../components/PageIntro.vue'

defineOptions({ name: 'PageCheckboxBasicView' })
</script>

<template>
  <v-container class="checkbox-basic-page py-8 py-md-12">
    <PageIntro
      description="체크박스 컴포넌트의 기본 배치와 항목 구성을 확인하는 퍼블리싱 예제입니다."
      eyebrow="FORM CONTROLS · CHECKBOX"
      title="체크박스 기본 페이지"
    />

    <div class="checkbox-sections">
      <div aria-labelledby="check1-title" class="checkbox-section" role="group">
        <h2 id="check1-title" class="checkbox-title text-h6">체크1 타이틀</h2>
        <div class="checkbox-list">
          <v-checkbox color="primary" hide-details label="체크1 항목 1" />
          <v-checkbox color="primary" hide-details label="체크1 항목 2" />
          <v-checkbox color="primary" hide-details label="체크1 항목 3" />
          <v-checkbox color="primary" hide-details label="체크1 항목 4" />
          <v-checkbox color="primary" hide-details label="체크1 항목 5" />
        </div>
      </div>

      <div aria-labelledby="check2-title" class="checkbox-section" role="group">
        <h2 id="check2-title" class="checkbox-title text-h6">체크2 타이틀</h2>
        <div class="checkbox-list">
          <v-checkbox color="primary" hide-details label="체크2 항목 1" />
        </div>
      </div>
    </div>
  </v-container>
</template>

<style scoped>
.checkbox-basic-page {
  max-width: 880px;
}

.checkbox-sections {
  display: grid;
  gap: 20px;
}

.checkbox-section {
  min-width: 0;
  padding: 8px 20px 20px;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.1);
  border-radius: 12px;
}

.checkbox-title {
  padding: 0 8px;
  margin: 0 0 8px;
}

.checkbox-list {
  display: grid;
  gap: 4px;
}
</style>
