<template>
  <article class="deep-style-card">
    <p class="deep-style-card__eyebrow">자식 컴포넌트</p>
    <h2 class="deep-style-card__title">내부 요소 스타일 예제</h2>
    <p class="deep-style-card__message">
      이 문단은 DeepStyleCard.vue 내부 요소이며, 부모 페이지의 scoped 스타일에서 :deep()으로
      선택되었습니다.
    </p>
    <span class="deep-style-card__badge">자식 컴포넌트 자체 스타일</span>
  </article>
</template>

<style scoped>
.deep-style-card {
  display: grid;
  gap: 12px;
  padding: 24px;
  border: 1px solid #d6deea;
  border-radius: 16px;
  background: #fff;
}

.deep-style-card__eyebrow {
  margin: 0;
  color: #64748b;
  font-size: 0.8rem;
  font-weight: 700;
}

.deep-style-card__title {
  margin: 0;
  color: #1e293b;
  font-size: 1.25rem;
}

.deep-style-card__message {
  margin: 0;
  color: #334155;
  line-height: 1.7;
}

.deep-style-card__badge {
  justify-self: start;
  padding: 4px 10px;
  border-radius: 999px;
  background: #e2e8f0;
  color: #334155;
  font-size: 0.8rem;
}
</style>
