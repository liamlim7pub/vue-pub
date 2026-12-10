<script setup>
import { computed, ref } from 'vue'
import PageIntro from '../components/PageIntro.vue'

defineOptions({ name: 'PageCheckboxSelectionView' })

const checkboxOptions = [
  { value: 'vue', label: 'Vue 컴포넌트' },
  { value: 'vuetify', label: 'Vuetify UI' },
  { value: 'router', label: 'Vue Router' },
  { value: 'pinia', label: 'Pinia 상태 관리' },
  { value: 'accessibility', label: '웹 접근성' },
]

const selectedOptions = ref([])
const isAgreementChecked = ref(false)

const selectedOptionLabels = computed(() =>
  checkboxOptions
    .filter((option) => selectedOptions.value.includes(option.value))
    .map((option) => option.label),
)

function updateOptionSelection(value, isSelected) {
  if (isSelected && !selectedOptions.value.includes(value)) {
    selectedOptions.value = [...selectedOptions.value, value]
  } else if (!isSelected) {
    selectedOptions.value = selectedOptions.value.filter((selected) => selected !== value)
  }
}

function resetSelections() {
  selectedOptions.value = []
  isAgreementChecked.value = false
}
</script>

<template>
  <v-container class="checkbox-page py-8 py-md-12">
    <PageIntro
      description="Vuetify 체크박스 컴포넌트로 여러 항목을 선택하거나 하나의 boolean 상태를 제어하는 방법을 확인합니다."
      eyebrow="FORM CONTROLS · CHECKBOX"
      title="체크박스 선택 예제"
    >
      <template #actions>
        <v-btn rounded="lg" variant="tonal" @click="resetSelections">선택 초기화</v-btn>
      </template>
    </PageIntro>

    <div class="checkbox-grid">
      <v-card class="checkbox-card" rounded="lg">
        <v-card-title class="text-h6">여러 항목 선택</v-card-title>
        <v-card-text class="pt-0 text-body-2 text-medium-emphasis">
          필요한 항목을 여러 개 선택할 수 있습니다. 현재 {{ selectedOptions.length }}개를
          선택했습니다.
        </v-card-text>

        <v-card-text class="checkbox-options pt-0">
          <v-checkbox
            v-for="option in checkboxOptions"
            :key="option.value"
            color="primary"
            hide-details
            :label="option.label"
            :model-value="selectedOptions.includes(option.value)"
            @update:model-value="updateOptionSelection(option.value, $event)"
          />
        </v-card-text>

        <v-divider />

        <v-card-text>
          <h2 class="text-subtitle-1 font-weight-bold">선택 결과</h2>
          <div v-if="selectedOptionLabels.length" class="selected-options mt-3">
            <v-chip
              v-for="label in selectedOptionLabels"
              :key="label"
              color="primary"
              size="small"
              variant="tonal"
            >
              {{ label }}
            </v-chip>
          </div>
          <p v-else class="mt-2 text-body-2 text-medium-emphasis" role="status">
            아직 선택한 항목이 없습니다.
          </p>
        </v-card-text>
      </v-card>

      <v-card class="checkbox-card" rounded="lg">
        <v-card-title class="text-h6">단일 항목 체크</v-card-title>
        <v-card-text class="pt-0 text-body-2 text-medium-emphasis">
          하나의 체크박스는 보통 true 또는 false 상태를 표현합니다.
        </v-card-text>

        <v-card-text class="single-checkbox">
          <v-checkbox
            v-model="isAgreementChecked"
            color="primary"
            hide-details
            label="안내 내용을 확인했습니다."
          />
          <v-chip :color="isAgreementChecked ? 'success' : 'default'" size="small" variant="tonal">
            {{ isAgreementChecked ? '확인함 (true)' : '미확인 (false)' }}
          </v-chip>
        </v-card-text>
      </v-card>
    </div>
  </v-container>
</template>

<style scoped>
.checkbox-page {
  max-width: 1120px;
}

.checkbox-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.checkbox-card {
  border: 1px solid rgba(var(--v-theme-on-surface), 0.1);
}

.checkbox-options {
  display: grid;
  gap: 4px;
}

.selected-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.single-checkbox {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

@media (max-width: 700px) {
  .checkbox-grid {
    grid-template-columns: 1fr;
  }

  .single-checkbox {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
