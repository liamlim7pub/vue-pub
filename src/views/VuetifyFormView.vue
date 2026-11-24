<script setup>
import { reactive, ref } from 'vue'

defineOptions({ name: 'VuetifyFormView' })

const formRef = ref(null)
const topics = ['Vue 기초', '컴포넌트', 'Vuetify', '기타']
const form = reactive({
  name: '',
  email: '',
  topic: null,
  message: '',
})
const submittedName = ref('')

const requiredRule = (value) => Boolean(value?.trim()) || '필수 입력 항목입니다.'
const emailRule = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || '올바른 이메일 주소를 입력해 주세요.'

// Vuetify 폼의 규칙 검증을 통과한 경우에만 제출 결과를 표시한다.
async function submitForm() {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  submittedName.value = form.name.trim()
}

function resetForm() {
  // reset 버튼은 폼 제출 버튼이 아님을 명시해 키보드 사용자도 예기치 않은 제출을 막는다.
  formRef.value.reset()
  submittedName.value = ''
}
</script>

<template>
  <main class="form-page">
    <header class="form-page__header">
      <p class="form-page__eyebrow">VUETIFY COMPONENTS</p>
      <h1>입력 폼</h1>
      <p>입력 규칙, 선택 입력, 제출 상태를 포함한 Vuetify 폼 예제입니다.</p>
    </header>

    <v-card class="form-card" rounded="xl">
      <v-card-text class="pa-6 pa-md-8">
        <!-- label과 required 상태를 입력마다 제공하고, v-form은 검증 후에만 제출을 처리한다. -->
        <v-form ref="formRef" @submit.prevent="submitForm">
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.name"
                :rules="[requiredRule]"
                autocomplete="name"
                label="이름"
                placeholder="홍길동"
                required
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.email"
                :rules="[requiredRule, emailRule]"
                autocomplete="email"
                label="이메일"
                placeholder="name@example.com"
                required
                type="email"
              />
            </v-col>
            <v-col cols="12">
              <v-select
                v-model="form.topic"
                :items="topics"
                :rules="[requiredRule]"
                label="문의 주제"
                placeholder="주제를 선택해 주세요"
                required
              />
            </v-col>
            <v-col cols="12">
              <v-textarea
                v-model="form.message"
                :rules="[requiredRule]"
                auto-grow
                label="메시지"
                placeholder="궁금한 점을 입력해 주세요."
                rows="4"
                required
              />
            </v-col>
          </v-row>

          <v-alert
            v-if="submittedName"
            class="mb-4"
            color="success"
            density="comfortable"
            role="status"
            type="success"
            variant="tonal"
            aria-live="polite"
          >
            {{ submittedName }}님, 입력 내용을 확인했습니다. (목업 제출)
          </v-alert>

          <div class="form-actions">
            <v-btn rounded="lg" type="button" variant="text" @click="resetForm">초기화</v-btn>
            <v-btn color="primary" rounded="lg" type="submit">입력 확인</v-btn>
          </div>
        </v-form>
      </v-card-text>
    </v-card>
  </main>
</template>

<style scoped>
.form-page {
  max-width: 880px;
  margin: 0 auto;
  padding: 48px 24px;
}

.form-page__header {
  margin-bottom: 28px;
}

.form-page__eyebrow {
  color: #a34b24;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.form-page__header h1 {
  margin: 0 0 10px;
  font-size: clamp(2rem, 5vw, 2.8rem);
}

.form-page__header > p:last-child {
  color: #64748b;
  line-height: 1.7;
}

.form-card {
  border: 1px solid #f0e2d9;
  background: linear-gradient(145deg, #fff 60%, #fff8f2);
}

/* Vuetify props로 지정하기 어려운 입력 내부 모서리와 배경만 deep 선택자로 보완한다. */
.form-page :deep(.v-field) {
  border-radius: 12px;
  background-color: rgb(255 255 255 / 82%);
}

.form-page :deep(.v-field--focused) {
  box-shadow: 0 0 0 3px rgb(163 75 36 / 12%);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

@media (max-width: 600px) {
  .form-actions {
    justify-content: stretch;
  }

  .form-actions > * {
    flex: 1;
  }
}
</style>
