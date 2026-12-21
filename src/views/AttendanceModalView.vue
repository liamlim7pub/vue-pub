<script setup>
import { computed, ref } from 'vue'
import CallInPanel from '../components/attendance/CallInPanel.vue'
import CallOutPanel from '../components/attendance/CallOutPanel.vue'
import { MOCK_MEETING_PHONE_NUMBERS, MOCK_USER } from '../mocks/meetingAttendance.js'

const dialogOpen = ref(true)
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
  <div class="modal-preview">
    <h1>모달 팝업 미리보기</h1>
    <p>모달을 닫은 뒤 버튼을 눌러 다시 열 수 있습니다.</p>
    <v-btn color="primary" @click="dialogOpen = true">참석 안내 열기</v-btn>
  </div>

  <v-dialog v-model="dialogOpen" aria-label="회의 참석 안내" max-height="90dvh" max-width="768">
    <v-card class="attendance-modal">
      <div class="attendance-modal__actions">
        <v-btn icon="mdi-close" aria-label="모달 닫기" variant="text" @click="dialogOpen = false" />
      </div>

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

      <div class="attendance-modal__content">
        <v-window v-model="activeTab">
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
      </div>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.modal-preview {
  display: flex;
  min-height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 24px;
  text-align: center;
}

.attendance-modal {
  display: flex;
  width: 100%;
  flex-direction: column;
  max-height: 90dvh;
  overflow: hidden;
}

.attendance-modal__actions {
  display: flex;
  flex: 0 0 48px;
  align-items: center;
  justify-content: flex-end;
  padding: 0 8px;
}

.tabs-header {
  flex: 0 0 56px;
  border-bottom: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

.tabs-header__inner {
  width: 100%;
  height: 56px;
}

.attendance-modal__content {
  box-sizing: border-box;
  flex: 0 0 400px;
  height: 400px;
  overflow-y: auto;
  overscroll-behavior-y: contain;
}

:deep(.tab-content) {
  box-sizing: border-box;
  width: 100%;
  max-width: 768px;
  min-height: 400px;
  margin-inline: auto;
  padding: 24px;
  text-align: center;
}
</style>
