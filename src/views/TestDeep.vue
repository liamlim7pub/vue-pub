<script setup>
import DeepStyleCard from '../components/DeepStyleCard.vue'

defineOptions({ name: 'TestDeep' })
</script>

<template>
  <main class="deep-style-example">
    <header class="deep-style-example__header">
      <p class="deep-style-example__eyebrow">VUE SCOPED CSS</p>
      <h1>:deep() 스타일링 예제</h1>
      <p>
        부모의 scoped CSS가 자식 컴포넌트 내부 요소까지 닿아야 할 때 :deep()을 사용할 수 있습니다.
      </p>
    </header>

    <section class="deep-style-example__section">
      <h2>자식 컴포넌트 내부 요소</h2>
      <p class="deep-style-example__description">
        아래 카드의 문단은 별도 컴포넌트 안에 있지만, 이 페이지의 scoped CSS에서 강조 스타일을
        적용합니다.
      </p>

      <DeepStyleCard />

      <pre
        class="deep-style-example__code"
      ><code>.deep-style-example :deep(.deep-style-card__message) {
  padding: 16px;
  border-left: 4px solid #6750a4;
  border-radius: 8px;
  background: #f3efff;
  color: #39266f;
}</code></pre>
    </section>

    <section class="deep-style-example__section deep-style-example__section--notice">
      <h2>언제 쓰고, 왜 아껴 써야 할까요?</h2>
      <ul>
        <li>필요한 경우: 자식 컴포넌트나 UI 라이브러리 내부 요소의 스타일을 조정할 때</li>
        <li>먼저 고려할 방법: 컴포넌트가 제공하는 props, class, CSS 변수 사용</li>
        <li>주의할 점: 내부 클래스나 DOM 구조가 바뀌면 선택자가 깨질 수 있음</li>
        <li>사용 팁: 페이지 루트 아래로 범위를 좁히고, 구체적인 클래스 하나만 선택하기</li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.deep-style-example {
  max-width: 880px;
  margin: 0 auto;
  padding: 48px 24px;
  color: #1e293b;
}

.deep-style-example__header {
  margin-bottom: 36px;
}

.deep-style-example__header h1 {
  margin: 0 0 12px;
  font-size: clamp(2rem, 5vw, 3rem);
}

.deep-style-example__header > p:last-child,
.deep-style-example__description {
  color: #64748b;
  line-height: 1.7;
}

.deep-style-example__eyebrow {
  color: #6750a4;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.deep-style-example__section {
  display: grid;
  gap: 16px;
  margin-bottom: 28px;
  padding: 24px;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  background: #fff;
}

.deep-style-example__section h2 {
  margin: 0;
  font-size: 1.2rem;
}

.deep-style-example__description {
  margin: 0;
}

/* 기본 scoped 스타일은 자식 컴포넌트 내부까지 닿지 않아 :deep()으로 범위를 통과한다. */
.deep-style-example :deep(.deep-style-card__message) {
  padding: 16px;
  border-left: 4px solid #6750a4;
  border-radius: 8px;
  background: #f3efff;
  color: #39266f;
}

.deep-style-example__code {
  overflow-x: auto;
  margin: 0;
  padding: 16px;
  border-radius: 8px;
  background: #172033;
  color: #e2e8f0;
  line-height: 1.6;
}

.deep-style-example__section--notice {
  background: #f8fafc;
}

.deep-style-example__section--notice ul {
  display: grid;
  gap: 10px;
  margin: 0;
  padding-left: 20px;
  color: #475569;
  line-height: 1.6;
}
</style>
