<script setup>
import { ref } from 'vue'
import PageIntro from '../components/PageIntro.vue'

defineOptions({ name: 'PageContentGuideView' })

const isGuidanceConfirmed = ref(false)

function confirmGuidance() {
  isGuidanceConfirmed.value = true
}
</script>

<template>
  <v-container class="content-guide-page py-8 py-md-12">
    <PageIntro
      description="페이지의 주요 안내와 확인 절차를 살펴볼 수 있는 콘텐츠 예제입니다."
      eyebrow="CONTENT · GUIDANCE"
      title="콘텐츠를 이용하기 전에 아래 안내 사항을 차례대로 확인해 주세요"
    />

    <article class="content-guide">
      <section aria-labelledby="guidance-list-title" class="guide-section">
        <h2 id="guidance-list-title" class="text-h5 font-weight-bold">이용 안내</h2>
        <ul class="guidance-list">
          <li class="guidance-item">
            아래 안내를 확인하면 페이지의 목적과 이용 방법을 쉽게 파악할 수 있습니다.
          </li>
          <li class="guidance-item">
            중요한 내용을 놓치지 않도록 안내를 읽고 필요한 경우 다시 확인해 주세요.
          </li>
        </ul>
      </section>

      <div class="guide-section">
        <p class="summary-text">
          이 페이지에는 총
          <strong class="guidance-count">2</strong>
          개의 안내 항목이 있습니다. 각 항목을 확인한 뒤 아래 버튼을 눌러 주세요.
        </p>
        <p class="summary-text text-medium-emphasis">
          확인 완료 상태는 이 페이지에서만 표시되며, 별도의 정보 저장이나 제출은 이루어지지
          않습니다.
        </p>
      </div>

      <div class="guide-actions">
        <v-btn
          color="primary"
          :disabled="isGuidanceConfirmed"
          rounded="lg"
          type="button"
          @click="confirmGuidance"
        >
          {{ isGuidanceConfirmed ? '확인 완료' : '안내 확인 완료' }}
        </v-btn>
        <p class="confirmation-status" role="status" aria-live="polite">
          {{ isGuidanceConfirmed ? '안내 내용을 확인했습니다.' : '' }}
        </p>
      </div>
    </article>
  </v-container>
</template>

<style scoped>
.content-guide-page {
  max-width: 880px;
}

.content-guide {
  display: grid;
  gap: 20px;
}

.guide-section {
  padding: 24px;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.14);
  border-radius: 12px;
}

.guidance-list {
  display: grid;
  gap: 18px;
  padding-inline-start: 24px;
  margin: 20px 0 0;
}

.guidance-item {
  padding-inline-start: 4px;
  line-height: 1.75;
}

.summary-text {
  margin: 8px 0 0;
  font-weight: 700;
  line-height: 1.75;
}

.guidance-count {
  color: rgb(var(--v-theme-primary));
}

.guide-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.confirmation-status {
  min-height: 24px;
  margin: 0;
  color: rgb(var(--v-theme-success));
}

@media (max-width: 600px) {
  .guide-section {
    padding: 20px 16px;
  }
}
</style>
