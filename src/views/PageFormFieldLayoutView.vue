<script setup>
import { computed, reactive, ref } from 'vue'
import PageIntro from '../components/PageIntro.vue'

defineOptions({ name: 'PageFormFieldLayoutView' })

const formData = reactive({
  name: '',
  participation: 'online',
  interests: [],
})

const isAlternateTextVisible = ref(false)
const conditionalText = computed(() =>
  isAlternateTextVisible.value
    ? '유형 2에서는 대체 안내 문구를 표시합니다.'
    : '유형 1에서는 기본 안내 문구를 표시합니다.',
)

const toggleTextType = () => {
  isAlternateTextVisible.value = !isAlternateTextVisible.value
}
</script>

<template>
  <v-container class="form-field-page py-8 py-md-12">
    <PageIntro
      description="왼쪽에는 항목 이름을, 오른쪽에는 입력 컨트롤을 배치하고 조건에 따라 안내 문구를 바꿉니다."
      eyebrow="FORM LAYOUT · FIELDS"
      title="폼 필드 레이아웃"
    >
      <template #actions>
        <v-btn
          aria-controls="conditional-text"
          :aria-pressed="isAlternateTextVisible"
          color="primary"
          rounded="lg"
          variant="tonal"
          @click="toggleTextType"
        >
          안내 문구 유형 {{ isAlternateTextVisible ? '2' : '1' }} · 전환
        </v-btn>
      </template>
    </PageIntro>

    <div class="form-fields">
      <div class="form-field">
        <label class="form-field__label" for="member-name">이름</label>
        <div class="form-field__control">
          <v-text-field
            id="member-name"
            v-model="formData.name"
            autocomplete="name"
            hide-details
            placeholder="이름을 입력해 주세요"
            variant="outlined"
          />
        </div>
      </div>

      <div class="form-field">
        <div id="participation-label" class="form-field__label">참여 방식</div>
        <div class="form-field__control">
          <v-radio-group
            v-model="formData.participation"
            aria-labelledby="participation-label"
            hide-details
            inline
          >
            <v-radio label="온라인" value="online" />
            <v-radio label="오프라인" value="offline" />
          </v-radio-group>
        </div>
      </div>

      <div class="form-field">
        <div id="interests-label" class="form-field__label">관심 항목</div>
        <div
          aria-labelledby="interests-label"
          class="form-field__control checkbox-options"
          role="group"
        >
          <v-checkbox
            v-model="formData.interests"
            hide-details
            label="Vue 컴포넌트"
            value="Vue 컴포넌트"
          />
          <v-checkbox
            v-model="formData.interests"
            hide-details
            label="Vuetify UI"
            value="Vuetify UI"
          />
          <v-checkbox
            v-model="formData.interests"
            hide-details
            label="웹 접근성"
            value="웹 접근성"
          />
        </div>
      </div>

      <div class="form-field">
        <div id="conditional-text-label" class="form-field__label">안내 문구</div>
        <div
          id="conditional-text"
          aria-live="polite"
          aria-labelledby="conditional-text-label"
          class="form-field__control"
          role="status"
        >
          {{ conditionalText }}
        </div>
      </div>
    </div>
  </v-container>
</template>

<style scoped>
.form-field-page {
  max-width: 960px;
}

.form-fields {
  overflow: hidden;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.14);
  border-radius: 12px;
}

.form-field {
  display: grid;
  grid-template-columns: minmax(150px, 220px) minmax(0, 1fr);
  align-items: start;
  gap: 20px;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.1);
}

.form-field:last-child {
  border-bottom: 0;
}

.form-field__label {
  padding-top: 12px;
  font-weight: 600;
}

.form-field__control {
  min-width: 0;
}

.checkbox-options {
  display: grid;
  gap: 4px;
}

@media (max-width: 600px) {
  .form-field {
    grid-template-columns: 1fr;
    gap: 8px;
    padding: 16px;
  }

  .form-field__label {
    padding-top: 0;
  }
}
</style>
