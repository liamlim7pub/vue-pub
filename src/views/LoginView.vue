<script setup>
import { computed, ref } from 'vue'
import AttendancePageLayout from '../components/attendance/AttendancePageLayout.vue'

defineOptions({ name: 'LoginView' })

const loginId = ref('')
const password = ref('')
const passwordVisible = ref(false)
const canLogin = computed(() => Boolean(loginId.value.trim() && password.value))
</script>

<template>
  <AttendancePageLayout page-title="로그인">
    <template #page-heading>
      <h2 id="login-title" class="auth-title auth-title--visually-hidden">로그인</h2>
    </template>

    <section class="auth-content" aria-labelledby="login-title">
      <form class="auth-form" @submit.prevent>
        <v-text-field
          v-model="loginId"
          label="아이디"
          autocomplete="username"
          autocapitalize="none"
          spellcheck="false"
          variant="outlined"
          hide-details
        />

        <v-text-field
          v-model="password"
          :type="passwordVisible ? 'text' : 'password'"
          label="비밀번호"
          autocomplete="current-password"
          variant="outlined"
          hide-details
        >
          <template #append-inner>
            <v-btn
              :icon="passwordVisible ? 'mdi-eye-off' : 'mdi-eye'"
              :aria-label="passwordVisible ? '비밀번호 숨기기' : '비밀번호 표시'"
              type="button"
              size="small"
              variant="text"
              @click="passwordVisible = !passwordVisible"
            />
          </template>
        </v-text-field>

        <v-btn type="submit" color="primary" block :disabled="!canLogin">로그인</v-btn>
      </form>
    </section>
  </AttendancePageLayout>
</template>

<style scoped>
.auth-content {
  max-width: 420px;
  margin-inline: auto;
}

.auth-title {
  margin: 0 0 24px;
  text-align: center;
}

.auth-title--visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  text-align: left;
}
</style>
