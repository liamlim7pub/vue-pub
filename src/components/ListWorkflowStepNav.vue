<script setup>
defineOptions({ name: 'ListWorkflowStepNav' })

defineProps({
  currentStep: {
    type: Number,
    required: true,
  },
})

const steps = [
  { number: 1, title: '기본 틀', path: '/examples/list-workflow/step-1' },
  { number: 2, title: '검색과 표', path: '/examples/list-workflow/step-2' },
  { number: 3, title: '선택과 페이지', path: '/examples/list-workflow/step-3' },
  { number: 4, title: '레이어와 완성', path: '/examples/list-workflow/step-4' },
]
</script>

<template>
  <nav aria-label="목록 화면 제작 단계" class="step-navigation">
    <v-btn
      v-for="step in steps"
      :key="step.number"
      :aria-current="step.number === currentStep ? 'step' : undefined"
      :color="step.number === currentStep ? 'primary' : undefined"
      :to="step.path"
      class="step-navigation__item"
      rounded="lg"
      :variant="step.number === currentStep ? 'tonal' : 'text'"
    >
      <span class="step-navigation__number">0{{ step.number }}</span>
      {{ step.title }}
    </v-btn>
  </nav>
</template>

<style scoped>
.step-navigation {
  display: flex;
  gap: 10px;
  padding: 10px;
  margin-bottom: 20px;
  overflow-x: auto;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.08);
  border-radius: 18px;
  background: rgb(var(--v-theme-surface));
}

.step-navigation__item {
  flex: 0 0 auto;
  font-weight: 600;
  transition:
    transform 160ms ease,
    background-color 160ms ease;
}

.step-navigation__item:hover {
  transform: translateY(-1px);
}

.step-navigation__number {
  margin-right: 8px;
  font-size: 0.75rem;
  font-weight: 700;
  opacity: 0.7;
}
</style>
