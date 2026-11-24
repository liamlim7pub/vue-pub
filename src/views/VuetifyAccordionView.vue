<script setup>
import { ref } from 'vue'

defineOptions({ name: 'VuetifyAccordionView' })

const openPanels = ref([0])
const questions = [
  {
    title: 'Vuetify 아코디언은 어떤 컴포넌트로 만드나요?',
    category: '기본',
    answer:
      'v-expansion-panels 안에 v-expansion-panel을 반복해서 배치합니다. 제목은 v-expansion-panel-title, 펼쳐지는 내용은 v-expansion-panel-text에 넣습니다.',
  },
  {
    title: '여러 패널을 동시에 열 수 있나요?',
    category: '상태',
    answer:
      'v-expansion-panels에 multiple을 지정하면 여러 항목을 열 수 있습니다. 이 예제는 openPanels를 v-model에 연결해 열린 항목을 Vue 상태로 확인합니다.',
  },
  {
    title: '커스텀 스타일은 어디에 적용하나요?',
    category: '스타일',
    answer:
      '색상이나 모양은 먼저 Vuetify의 color, variant, rounded 같은 props로 조정합니다. 컴포넌트 내부 요소를 세밀하게 바꿔야 할 때만 scoped 스타일의 :deep()을 좁은 범위로 사용합니다.',
  },
]
</script>

<template>
  <main class="accordion-page">
    <header class="accordion-page__header">
      <p class="accordion-page__eyebrow">VUETIFY COMPONENTS</p>
      <h1>아코디언</h1>
      <p>질문을 누르면 답변이 펼쳐지는 Vuetify 확장 패널 예제입니다.</p>
    </header>

    <section aria-labelledby="accordion-list-title">
      <h2 id="accordion-list-title" class="accordion-page__section-title">질문 모음</h2>
      <v-card class="accordion-card" rounded="xl">
        <v-card-text class="pa-0">
          <!-- multiple와 v-model로 펼쳐진 패널을 추적하고 각 질문을 데이터로 반복한다. -->
          <!-- Vuetify 제목 컨트롤은 키보드 조작과 펼침 상태 의미(aria-expanded)를 제공한다. -->
          <v-expansion-panels
            v-model="openPanels"
            aria-label="Vuetify 학습 질문과 답변"
            class="accordion-panels"
            multiple
            variant="accordion"
          >
            <v-expansion-panel
              v-for="(question, index) in questions"
              :key="question.title"
              :value="index"
            >
              <v-expansion-panel-title>
                <span class="accordion-card__number" aria-hidden="true">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
                <span>{{ question.title }}</span>
                <v-chip class="ml-auto mr-4" color="primary" size="small" variant="tonal">
                  {{ question.category }}
                </v-chip>
              </v-expansion-panel-title>
              <v-expansion-panel-text>{{ question.answer }}</v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </v-card-text>
      </v-card>
    </section>

    <p class="accordion-page__hint">
      현재 열린 패널 인덱스: {{ openPanels.length ? openPanels.join(', ') : '없음' }}
    </p>
  </main>
</template>

<style scoped>
.accordion-page {
  max-width: 880px;
  margin: 0 auto;
  padding: 48px 24px;
}

.accordion-page__header {
  margin-bottom: 28px;
}

.accordion-page__eyebrow {
  color: #6750a4;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.accordion-page__header h1 {
  margin: 0 0 10px;
  font-size: clamp(2rem, 5vw, 2.8rem);
}

.accordion-page__header > p:last-child,
.accordion-page__hint {
  color: #64748b;
  line-height: 1.7;
}

.accordion-page__section-title {
  margin: 0 0 12px;
  font-size: 1.2rem;
}

.accordion-card {
  overflow: hidden;
  border: 1px solid #e6e1f0;
  background: #fff;
}

/* 기본 scoped CSS는 Vuetify 내부 DOM에 닿지 않으므로 :deep()으로 제목 행만 좁게 꾸민다. */
.accordion-page :deep(.v-expansion-panel-title) {
  min-height: 76px;
  font-weight: 600;
}

/* 답변 영역의 기본 여백을 조정하되 v-expansion-panel-text 내부만 대상으로 제한한다. */
.accordion-page :deep(.v-expansion-panel-text__wrapper) {
  padding: 4px 24px 24px 66px;
  color: #475569;
  line-height: 1.8;
}

.accordion-card__number {
  margin-right: 14px;
  color: #6750a4;
  font-size: 0.78rem;
  font-weight: 700;
}

.accordion-page__hint {
  margin-top: 16px;
  font-size: 0.85rem;
}
</style>
