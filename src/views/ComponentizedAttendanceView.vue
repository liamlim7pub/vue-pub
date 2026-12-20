<script setup>
import { computed, ref } from 'vue'
import vueLogo from '../assets/vue.svg'
import CallInPanel from '../components/attendance/CallInPanel.vue'
import CallOutPanel from '../components/attendance/CallOutPanel.vue'
import {
  MOCK_FIXED_SELECT_OPTIONS,
  MOCK_MEETING_PHONE_NUMBERS,
  MOCK_USER,
} from '../mocks/meetingAttendance.js'

defineOptions({ name: 'ComponentizedAttendanceView' })

const activeTab = ref('call-out')
const user = MOCK_USER
const hasPhoneNumber = ref(Boolean(user.phoneNumber))
const meetingStarted = ref(false)
const meetingCountries = [...new Set(MOCK_MEETING_PHONE_NUMBERS.map((phone) => phone.country))]
const selectedCountry = ref('한국')
const selectedCountryPhoneNumbers = computed(() =>
  MOCK_MEETING_PHONE_NUMBERS.filter((phone) => phone.country === selectedCountry.value),
)

const togglePhoneStatus = () => {
  hasPhoneNumber.value = !hasPhoneNumber.value
}

const toggleMeetingStatus = () => {
  meetingStarted.value = !meetingStarted.value
  selectedCountry.value = '한국'
}
</script>

<template>
  <div class="page-shell">
    <h1 class="sr-only">회의 참석 방법</h1>

    <header class="brand-header">
      <a class="brand" href="/" aria-label="Vue Pub 홈">
        <img :src="vueLogo" alt="" class="brand__logo" />
        <span>Vue Pub</span>
      </a>
    </header>

    <div class="tabs-header">
      <v-tabs
        v-model="activeTab"
        class="tabs-header__inner"
        align-tabs="center"
        color="primary"
        grow
        aria-label="회의 참석 방법"
      >
        <v-tab id="call-out-tab" aria-controls="call-out-panel" value="call-out">
          전화걸어 참석하기
        </v-tab>
        <v-tab id="call-in-tab" aria-controls="call-in-panel" value="call-in">
          전화받아 참석하기
        </v-tab>
      </v-tabs>
    </div>

    <div class="content-scroll">
      <CallOutPanel
        v-show="activeTab === 'call-out'"
        :user="user"
        :has-phone-number="hasPhoneNumber"
      />
      <CallInPanel
        v-show="activeTab === 'call-in'"
        v-model:selected-country="selectedCountry"
        :meeting-started="meetingStarted"
        :meeting-countries="meetingCountries"
        :selected-country-phone-numbers="selectedCountryPhoneNumbers"
      />
    </div>

    <div class="fixed-select-footer">
      <v-select
        class="fixed-select-footer__select"
        :items="MOCK_FIXED_SELECT_OPTIONS"
        label="고정 영역 선택"
        variant="outlined"
        hide-details
      />
    </div>

    <aside class="ui-check-layer" aria-label="UI 확인용 상태 설정">
      <span class="ui-check-layer__label">UI 확인</span>
      <div class="ui-check-layer__row">
        <v-btn
          aria-label="등록된 전화번호 상태 변경"
          :aria-pressed="hasPhoneNumber"
          size="small"
          variant="outlined"
          @click="togglePhoneStatus"
        >
          전화번호
        </v-btn>
        <span class="ui-check-layer__status" role="status">
          {{ hasPhoneNumber ? '있음' : '없음' }}
        </span>
      </div>
      <div class="ui-check-layer__row">
        <v-btn
          aria-label="회의 상태 변경"
          :aria-pressed="meetingStarted"
          size="small"
          variant="outlined"
          @click="toggleMeetingStatus"
        >
          회의 상태
        </v-btn>
        <span class="ui-check-layer__status" role="status">
          {{ meetingStarted ? '회의 시작 후' : '회의 시작 전' }}
        </span>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.page-shell {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 360px;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
}

.sr-only {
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

.brand-header {
  display: flex;
  flex: 0 0 88px;
  align-items: center;
  justify-content: center;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: inherit;
  font-size: 20px;
  font-weight: 700;
  text-decoration: none;
}

.brand__logo {
  display: block;
  width: 36px;
  height: 36px;
}

.tabs-header {
  flex: 0 0 56px;
  border-bottom: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

.tabs-header__inner {
  width: 100%;
  max-width: 768px;
  height: 56px;
  margin-inline: auto;
}

.content-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior-y: contain;
}

.fixed-select-footer {
  box-sizing: border-box;
  display: flex;
  flex: 0 0 72px;
  align-items: center;
  justify-content: center;
  padding: 8px 24px;
  border-top: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

.fixed-select-footer__select {
  width: 100%;
  max-width: 480px;
}

:deep(.tab-content) {
  box-sizing: border-box;
  width: 100%;
  min-width: 360px;
  max-width: 768px;
  min-height: 400px;
  margin-inline: auto;
  padding: 24px;
  text-align: center;
}

.ui-check-layer {
  position: fixed;
  right: 16px;
  bottom: 88px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
  border-radius: 8px;
  background: rgb(var(--v-theme-surface));
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

.ui-check-layer__label {
  color: rgba(var(--v-theme-on-surface), 0.7);
  font-size: 0.875rem;
}

.ui-check-layer__status {
  min-width: 2rem;
  font-size: 0.875rem;
  font-weight: 600;
}

.ui-check-layer__row {
  display: flex;
  align-items: center;
  gap: 10px;
}

@media (max-width: 480px) {
  .ui-check-layer {
    right: 12px;
    bottom: 84px;
  }
}
</style>
