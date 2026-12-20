<script setup>
import { computed, ref } from 'vue'
import vueLogo from '../assets/vue.svg'

defineOptions({ name: 'ResponsiveTabbedPage' })
const props = defineProps({
  inDialog: {
    type: Boolean,
    default: false,
  },
})

const activeTab = ref('call-out')
const user = {
  loginId: 'asdasjlk.afg',
  phoneNumber: '82 0000 2222 3333',
}
const hasPhoneNumber = ref(Boolean(user.phoneNumber))
const meetingStarted = ref(false)
const meetingPhoneNumbers = [
  { country: '한국', code: '82', number: '0000 0000 0000', free: true },
  { country: '한국', code: '82', number: '1111 1111 1111', free: true },
  { country: '한국', code: '82', number: '2222 2222 2222', free: false },
  { country: '한국', code: '82', number: '3333 3333 3333', free: false },
  { country: '일본', code: '81', number: '0000 0000 0000', free: true },
  { country: '일본', code: '81', number: '1111 1111 1111', free: false },
  { country: '미국', code: '1', number: '000 000 0000', free: true },
  { country: '미국', code: '1', number: '111 111 1111', free: false },
  { country: '중국', code: '86', number: '000 0000 0000', free: true },
  { country: '중국', code: '86', number: '111 1111 1111', free: false },
]
const meetingCountries = [...new Set(meetingPhoneNumbers.map((phone) => phone.country))]
const selectedCountry = ref('한국')
const selectedCountryPhoneNumbers = computed(() =>
  meetingPhoneNumbers.filter((phone) => phone.country === selectedCountry.value),
)

const togglePhoneStatus = () => {
  hasPhoneNumber.value = !hasPhoneNumber.value
}

const toggleMeetingStatus = () => {
  meetingStarted.value = !meetingStarted.value
  selectedCountry.value = '한국'
}

const refreshPage = () => {
  window.location.reload()
}
</script>

<template>
  <div class="page-shell" :class="{ 'page-shell--modal': props.inDialog }">
    <header v-if="!props.inDialog" class="brand-header">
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
      <section
        v-show="activeTab === 'call-out'"
        id="call-out-panel"
        class="tab-content"
        role="tabpanel"
        aria-labelledby="call-out-tab"
        tabindex="0"
      >
        <p class="text-body-1 mb-6">전화를 걸어 회의에 참석합니다.</p>

        <ul class="account-details" aria-label="사용자 정보">
          <li class="account-details__item">
            <span class="sr-only">로그인 아이디: </span>{{ user.loginId }}
          </li>
          <li class="account-details__item">
            <span class="sr-only">등록된 전화번호: </span>
            <span v-if="hasPhoneNumber">{{ user.phoneNumber }}</span>
            <span v-else role="status">등록된 전화번호가 없습니다.</span>
          </li>
        </ul>

        <p v-if="!hasPhoneNumber" id="phone-notice" class="phone-notice" role="status">
          안내문구 안내문구
        </p>

        <v-btn
          class="mt-6"
          color="primary"
          :disabled="!hasPhoneNumber"
          :aria-describedby="!hasPhoneNumber ? 'phone-notice' : undefined"
        >
          전화걸기
        </v-btn>
      </section>

      <section
        v-show="activeTab === 'call-in'"
        id="call-in-panel"
        class="tab-content"
        role="tabpanel"
        aria-labelledby="call-in-tab"
        tabindex="0"
      >
        <template v-if="!meetingStarted">
          <p class="text-body-1 mb-6">회의에 참석합니다.</p>

          <ol class="instructions-list">
            <li>
              <p>
                셀렉트 박스에서 국가를 선택하면, 해당 국가에서 회의에 연결할 수 있는 전화번호가
                표시됩니다.
              </p>
            </li>
            <li>
              <p>
                목록에서 이용할 번호를 확인해 주세요. 무료 표시가 있는 번호는 무료로 이용할 수
                있습니다.
              </p>
            </li>
            <li>
              <p>
                선택한 번호로 전화한 뒤, 음성 안내에 따라 회의 참석 정보를 입력하면 회의에
                연결됩니다.
              </p>
            </li>
          </ol>

          <div class="country-selection">
            <v-select
              v-model="selectedCountry"
              :items="meetingCountries"
              label="국가 선택"
              variant="outlined"
            />

            <ul
              v-if="selectedCountry"
              class="phone-number-list"
              :aria-label="`${selectedCountry} 회의 참석 전화번호`"
            >
              <li v-for="phone in selectedCountryPhoneNumbers" :key="phone.number">
                <span>{{ phone.country }} {{ phone.code }} {{ phone.number }}</span>
                <v-chip v-if="phone.free" color="success" size="small" variant="tonal">
                  무료
                </v-chip>
              </li>
            </ul>
          </div>
        </template>

        <template v-else>
          <p class="text-body-1" role="status">안내문구</p>
          <v-btn class="mt-6" color="primary" @click="refreshPage">새로고침</v-btn>
        </template>
      </section>
    </div>

    <div v-if="!props.inDialog" class="fixed-select-footer">
      <v-select
        class="fixed-select-footer__select"
        :items="['옵션 1', '옵션 2', '옵션 3']"
        label="고정 영역 선택"
        variant="outlined"
        hide-details
      />
    </div>

    <aside
      class="ui-check-layer"
      :class="{ 'ui-check-layer--modal': props.inDialog }"
      aria-label="UI 확인용 상태 설정"
    >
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
          aria-label="회의 시작 상태 변경"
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

.page-shell--modal {
  position: relative;
  min-width: 0;
  height: calc(90dvh - 56px);
  max-height: calc(90dvh - 56px);
}

.page-shell--modal .tab-content {
  min-width: 0;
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

.tab-content {
  box-sizing: border-box;
  width: 100%;
  min-width: 360px;
  max-width: 768px;
  min-height: 400px;
  margin-inline: auto;
  padding: 24px;
  text-align: center;
}

.account-details {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 480px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
  border-top: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

.account-details__item {
  width: 100%;
  padding: 16px 0;
  border-bottom: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

.account-details__item span {
  overflow-wrap: anywhere;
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

.phone-notice {
  margin-top: 16px;
  color: rgb(var(--v-theme-error));
}

.instructions-list {
  counter-reset: instruction;
  list-style: none;
  max-width: 480px;
  margin: 0 auto;
  padding: 0;
  text-align: center;
}

.instructions-list li {
  counter-increment: instruction;
  padding: 8px 0;
}

.instructions-list li p:first-of-type::before {
  content: counter(instruction) '. ';
  font-weight: 600;
  white-space: nowrap;
}

.instructions-list p {
  margin: 4px 0;
  overflow-wrap: break-word;
  text-wrap: pretty;
  word-break: keep-all;
}

.country-selection {
  max-width: 480px;
  margin: 24px auto 0;
  text-align: left;
}

.phone-number-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}

.phone-number-list li {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  padding: 8px;
  border-bottom: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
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

.ui-check-layer--modal {
  position: absolute;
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

@media (max-height: 480px) {
  .page-shell--modal {
    height: calc(100dvh - 96px);
    max-height: calc(100dvh - 96px);
  }
}
</style>
