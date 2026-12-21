<script setup>
import { computed, ref } from 'vue'
import AttendancePageLayout from '../components/attendance/AttendancePageLayout.vue'
import CallInPanel from '../components/attendance/CallInPanel.vue'
import CallOutPanel from '../components/attendance/CallOutPanel.vue'
import { MOCK_MEETING_PHONE_NUMBERS, MOCK_USER } from '../mocks/meetingAttendance.js'

defineOptions({ name: 'ComponentizedAttendanceView' })

const activeTab = ref('call-out')
const user = MOCK_USER
const hasPhoneNumber = Boolean(user.phoneNumber)
const meetingStarted = false
const meetingCountries = [...new Set(MOCK_MEETING_PHONE_NUMBERS.map((phone) => phone.country))]
const selectedCountry = ref('한국')
const selectedCountryPhoneNumbers = computed(() =>
  MOCK_MEETING_PHONE_NUMBERS.filter((phone) => phone.country === selectedCountry.value),
)
</script>

<template>
  <AttendancePageLayout page-title="회의 참석 방법">
    <template #subheader>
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
    </template>

    <template #scroll-content>
      <v-window v-model="activeTab" class="attendance-window">
        <v-window-item value="call-out">
          <CallOutPanel :user="user" :has-phone-number="hasPhoneNumber" />
        </v-window-item>
        <v-window-item value="call-in">
          <CallInPanel
            v-model:selected-country="selectedCountry"
            :meeting-started="meetingStarted"
            :meeting-countries="meetingCountries"
            :selected-country-phone-numbers="selectedCountryPhoneNumbers"
          />
        </v-window-item>
      </v-window>
    </template>
  </AttendancePageLayout>
</template>

<style scoped>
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
</style>
