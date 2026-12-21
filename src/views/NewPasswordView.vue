<script setup>
import { computed, ref } from 'vue'
import AttendancePageLayout from '../components/attendance/AttendancePageLayout.vue'

defineOptions({ name: 'NewPasswordView' })

const currentPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const currentPasswordVisible = ref(false)
const newPasswordVisible = ref(false)
const confirmPasswordVisible = ref(false)
const hasValidNewPassword = computed(() => /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(newPassword.value))
const hasValidConfirmation = computed(() =>
  /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(confirmPassword.value),
)
const canConfirm = computed(() =>
  Boolean(currentPassword.value && newPassword.value && confirmPassword.value),
)
</script>

<template>
  <AttendancePageLayout page-title="새 비밀번호 입력" page-heading-visible>
    <template #page-heading>
      <h2 id="new-password-title" class="auth-title">새 비밀번호 입력</h2>
    </template>

    <section class="auth-content" aria-labelledby="new-password-title">
      <form class="auth-form" @submit.prevent>
        <v-text-field
          v-model="currentPassword"
          :type="currentPasswordVisible ? 'text' : 'password'"
          label="기존 비밀번호"
          autocomplete="current-password"
          variant="outlined"
          hide-details
        >
          <template #append-inner>
            <v-btn
              :icon="currentPasswordVisible ? 'mdi-eye-off' : 'mdi-eye'"
              :aria-label="currentPasswordVisible ? '기존 비밀번호 숨기기' : '기존 비밀번호 표시'"
              type="button"
              size="small"
              variant="text"
              @click="currentPasswordVisible = !currentPasswordVisible"
            />
          </template>
        </v-text-field>

        <div class="password-field-row">
          <v-text-field
            v-model="newPassword"
            class="password-field-row__input"
            :type="newPasswordVisible ? 'text' : 'password'"
            label="새 비밀번호"
            autocomplete="new-password"
            variant="outlined"
            hide-details
          >
            <template #append-inner>
              <v-btn
                :icon="newPasswordVisible ? 'mdi-eye-off' : 'mdi-eye'"
                :aria-label="newPasswordVisible ? '새 비밀번호 숨기기' : '새 비밀번호 표시'"
                type="button"
                size="small"
                variant="text"
                @click="newPasswordVisible = !newPasswordVisible"
              />
            </template>
          </v-text-field>
          <span class="password-validity">
            <v-icon
              v-if="hasValidNewPassword"
              color="success"
              role="img"
              aria-label="새 비밀번호 형식 확인됨"
            >
              mdi-check-circle
            </v-icon>
          </span>
        </div>

        <div class="password-field-row">
          <v-text-field
            v-model="confirmPassword"
            class="password-field-row__input"
            :type="confirmPasswordVisible ? 'text' : 'password'"
            label="새 비밀번호 확인"
            autocomplete="new-password"
            variant="outlined"
            hide-details
          >
            <template #append-inner>
              <v-btn
                :icon="confirmPasswordVisible ? 'mdi-eye-off' : 'mdi-eye'"
                :aria-label="confirmPasswordVisible ? '확인 비밀번호 숨기기' : '확인 비밀번호 표시'"
                type="button"
                size="small"
                variant="text"
                @click="confirmPasswordVisible = !confirmPasswordVisible"
              />
            </template>
          </v-text-field>
          <span class="password-validity">
            <v-icon
              v-if="hasValidConfirmation"
              color="success"
              role="img"
              aria-label="비밀번호 확인 형식 확인됨"
            >
              mdi-check-circle
            </v-icon>
          </span>
        </div>

        <v-btn type="submit" color="primary" block :disabled="!canConfirm">확인</v-btn>
      </form>
    </section>
  </AttendancePageLayout>
</template>

<style scoped>
.auth-content {
  max-width: 480px;
  margin-inline: auto;
}

.auth-title {
  margin: 0 0 24px;
  text-align: center;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  text-align: left;
}

.password-field-row {
  position: relative;
}

.password-field-row__input {
  width: 100%;
}

.password-validity {
  position: absolute;
  top: 50%;
  right: -32px;
  display: grid;
  width: 24px;
  transform: translateY(-50%);
  place-items: center;
}
</style>
