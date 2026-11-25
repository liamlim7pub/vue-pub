<script setup>
import ListWorkflowActions from '../components/ListWorkflowActions.vue'
import ListWorkflowLearningGuide from '../components/ListWorkflowLearningGuide.vue'
import ListWorkflowStepNav from '../components/ListWorkflowStepNav.vue'

defineOptions({ name: 'ListWorkflowStep1View' })
</script>

<template>
  <v-container class="workflow-page py-8 py-md-12">
    <ListWorkflowStepNav :current-step="1" />

    <header class="workflow-page__header">
      <div>
        <p class="workflow-eyebrow text-overline text-primary font-weight-bold">
          LIST SCREEN · STEP 01
        </p>
        <!-- h1부터 시작하는 제목 계층으로 화면의 주요 영역을 구분한다. -->
        <h1 class="text-h4 text-md-h3 font-weight-bold">업무 요청 관리</h1>
        <p class="text-body-1 text-medium-emphasis mt-2">
          먼저 페이지 제목과 자주 쓰는 상단 액션으로 화면의 기본 틀을 만듭니다.
        </p>
      </div>
      <!-- 반복되는 상단 액션은 공통 컴포넌트로 만들어 이후 단계에서도 재사용한다. -->
      <ListWorkflowActions />
    </header>

    <v-card class="workflow-stage-card" rounded="xl">
      <v-card-text class="pa-6 pa-md-8">
        <div class="stage-placeholder">
          <v-avatar color="primary" size="56" variant="tonal">
            <v-icon icon="mdi-view-dashboard-outline" size="28" />
          </v-avatar>
          <h2 class="text-h6 font-weight-bold mt-4">목록 화면의 기본 레이아웃</h2>
          <p class="text-body-2 text-medium-emphasis mt-2">
            현재 단계에서는 제목과 상단 액션을 배치했습니다. 다음 단계에서 검색창과 스크롤 가능한
            데이터 테이블을 추가합니다.
          </p>
        </div>

        <v-row class="mt-4">
          <v-col cols="12" md="4">
            <v-card class="layout-preview" rounded="lg" variant="tonal">
              <v-card-text>
                <span class="text-overline">AREA 01</span>
                <p class="font-weight-bold">검색 조건</p>
                <p class="text-caption">다음 단계에 추가</p>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card class="layout-preview" rounded="lg" variant="tonal">
              <v-card-text>
                <span class="text-overline">AREA 02</span>
                <p class="font-weight-bold">요청 테이블</p>
                <p class="text-caption">사용자 · 제목 · 부서 · 요청 일시</p>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card class="layout-preview" rounded="lg" variant="tonal">
              <v-card-text>
                <span class="text-overline">AREA 03</span>
                <p class="font-weight-bold">페이지 이동과 작업</p>
                <p class="text-caption">후속 단계에서 추가</p>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <div class="workflow-next">
      <span class="text-body-2 text-medium-emphasis">다음: 검색창과 고정 높이 테이블</span>
      <v-btn color="primary" rounded="lg" to="/examples/list-workflow/step-2">
        2단계로 이동
        <v-icon end icon="mdi-arrow-right" />
      </v-btn>
    </div>

    <ListWorkflowLearningGuide :step="1" />
  </v-container>
</template>

<style scoped>
.workflow-page {
  max-width: 1180px;
}

.workflow-page__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  padding: 28px;
  margin-bottom: 24px;
  border: 1px solid rgba(var(--v-theme-primary), 0.12);
  border-radius: 24px;
  background: rgb(var(--v-theme-surface));
  box-shadow: 0 16px 42px rgba(15, 23, 42, 0.07);
}

.workflow-page__header h1 {
  letter-spacing: -0.035em;
}

.workflow-eyebrow {
  display: block;
  margin: 0 0 10px;
}

.workflow-stage-card {
  border: 1px solid rgba(var(--v-theme-on-surface), 0.08);
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.055);
}

.stage-placeholder {
  max-width: 620px;
  padding: 24px 12px;
  margin: 0 auto;
  text-align: center;
}

.stage-placeholder p {
  line-height: 1.8;
}

.layout-preview {
  height: 100%;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.06);
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;
}

.layout-preview:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08);
}

.layout-preview p {
  margin-top: 6px;
}

.workflow-next {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  margin-top: 20px;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.08);
  border-radius: 18px;
  background: rgb(var(--v-theme-surface));
}

@media (max-width: 760px) {
  .workflow-page__header {
    align-items: flex-start;
    flex-direction: column;
    padding: 22px;
  }
}

@media (max-width: 480px) {
  .workflow-next {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
