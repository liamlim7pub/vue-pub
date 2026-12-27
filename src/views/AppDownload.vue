<template>
  <v-container class="download-page" max-width="480">
    <!-- 1. 조건에 따라 바뀌는 SVG 로고 영역 -->
    <div class="logo-area">
      <img
        :src="currentLogo"
        :alt="logoType === 'primary' ? '서비스 로고 A' : '서비스 로고 B'"
        class="logo-img"
      />
    </div>

    <!-- 2. 디바이스 선택 (Android / iOS) - v-btn-toggle 사용 -->
    <v-btn-toggle
      v-model="selectedOs"
      mandatory
      divided
      variant="outlined"
      class="os-toggle"
    >
      <v-btn
        value="android"
        class="os-btn"
        :disabled="detectedOs === 'ios'"
      >
        <v-icon icon="mdi-android" class="mr-2" />
        Android
      </v-btn>

      <v-btn
        value="ios"
        class="os-btn"
        :disabled="detectedOs === 'android'"
      >
        <v-icon icon="mdi-apple" class="mr-2" />
        iOS
      </v-btn>
    </v-btn-toggle>

    <!-- 3. OS별 안내 문구 및 다운로드 버튼 영역 -->
    <section class="content-area">
      <div class="os-info">
        <p class="info-title">지원가능 OS</p>
        <p class="info-version">{{ currentContent.supportedOs }}</p>

        <ul class="notice-list">
          <li v-for="(notice, idx) in currentContent.notices" :key="idx">
            * {{ notice }}
          </li>
        </ul>
      </div>

      <div class="action-buttons">
        <v-btn
          v-for="btn in currentContent.buttons"
          :key="btn.label"
          block
          size="x-large"
          color="#2c3e5e"
          class="download-btn"
          @click="handleDownload(btn.url)"
        >
          {{ btn.label }}
        </v-btn>
      </div>

      <p v-if="currentContent.helpText" class="help-text">
        {{ currentContent.helpText }}
      </p>
    </section>

    <!-- 4. 하단 공통 영역 -->
    <footer class="footer-area">
      <button type="button" class="link-btn" @click="openPermissionGuide">
        [앱 접근 권한 안내]
      </button>

      <v-divider class="my-5" />

      <p class="support-text">
        고객센터 1661-3311 (2&gt;3&gt;4 또는 말로 하는 ARS)
      </p>

      <button type="button" class="lang-btn" @click="toggleLanguage">
        {{ lang === 'ko' ? 'English' : '한국어' }}
      </button>
    </footer>
  </v-container>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
// Vite 환경: src/assets 폴더의 SVG 파일 import
import logoA from '@/assets/logo-a.svg'
import logoB from '@/assets/logo-b.svg'

// 예: props나 외부 조건으로 로고 타입 결정 ('A' | 'B')
const props = defineProps({
  logoType: {
    type: String,
    default: 'A',
  },
})

const currentLogo = computed(() => (props.logoType === 'A' ? logoA : logoB))

// 'android' | 'ios' | 'other'(PC 등)
const detectedOs = ref('other')
const selectedOs = ref('android')
const lang = ref('ko')

// OS별 다른 컨텐츠 데이터 정의
const osContents = {
  android: {
    supportedOs: '5.0 이상',
    notices: [
      '회사 보안 정책에 의해 서비스 이용이 제한될 수 있습니다.',
      'Knox 컨테이너에서는 설치가 불가능합니다.',
    ],
    buttons: [
      { label: '수동 다운로드', url: '/download/android-apk' },
      { label: 'Google Play Store', url: 'https://play.google.com/store' },
    ],
    helpText:
      '설치에 이상이 있는 경우, 설정 > 보안 > 출처를 알 수 없는 앱 설치를 체크하시면 설치 가능합니다.',
  },
  ios: {
    supportedOs: 'iOS 14.0 이상',
    notices: [
      '회사 보안 정책에 의해 서비스 이용이 제한될 수 있습니다.',
      'iOS 기기 설정에서 기업용 앱 신뢰 설정이 필요할 수 있습니다.',
    ],
    buttons: [
      { label: 'App Store', url: 'https://apps.apple.com' },
    ],
    helpText:
      '설치 후 실행이 안 되는 경우, 설정 > 일반 > VPN 및 기기 관리에서 신뢰를 선택해 주세요.',
  },
}

const currentContent = computed(() => osContents[selectedOs.value])

// 접속 디바이스 OS 감지
const detectDeviceOs = () => {
  const ua = navigator.userAgent || ''
  if (/android/i.test(ua)) return 'android'
  if (/iPad|iPhone|iPod/.test(ua)) return 'ios'
  return 'other'
}

onMounted(() => {
  const os = detectDeviceOs()
  detectedOs.value = os
  // PC(other) 접속 시에는 기본값 'android'로 두고 둘 다 클릭 가능하게 유지
  selectedOs.value = os === 'ios' ? 'ios' : 'android'
})

const handleDownload = (url) => {
  window.location.href = url
}

const openPermissionGuide = () => {
  // 권한 안내 모달/다이얼로그 오픈 로직
}

const toggleLanguage = () => {
  lang.value = lang.value === 'ko' ? 'en' : 'ko'
}
</script>

<style scoped>
.download-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 40px 20px 32px;
  color: #222;
}

/* 로고 영역 */
.logo-area {
  display: flex;
  justify-content: center;
  margin-bottom: 36px;
}

.logo-img {
  max-width: 240px;
  width: 100%;
  height: auto;
  display: block;
}

/* 디바이스 선택 버튼 그룹 */
.os-toggle {
  width: 100%;
  height: 48px !important;
  border-radius: 4px;
  margin-bottom: 24px;
}

.os-btn {
  flex: 1 1 50%;
  text-transform: none;
  font-size: 16px;
  font-weight: 500;
  color: #666;
  border-color: #c5cad3 !important;
}

/* 선택(활성)된 버튼 테두리 강조 */
.os-btn.v-btn--active {
  color: #222;
  border: 1.5px solid #2c3e5e !important;
  background-color: #fff !important;
}

/* 비활성(다른 OS) 버튼 스타일 */
.os-btn.v-btn--disabled {
  opacity: 0.45;
  background-color: #f7f8fa;
}

/* 본문 영역 */
.content-area {
  display: flex;
  flex-direction: column;
}

.info-title {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 4px;
}

.info-version {
  font-size: 15px;
  font-weight: 600;
  color: #555;
  margin-bottom: 16px;
}

.notice-list {
  list-style: none;
  padding: 0;
  margin: 0 0 28px;
  font-size: 13px;
  line-height: 1.6;
  color: #333;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 12px;
}

.download-btn {
  height: 54px !important;
  font-size: 17px;
  font-weight: 500;
  text-transform: none;
  letter-spacing: 0;
  color: #fff;
  border-radius: 4px;
}

.help-text {
  font-size: 13px;
  line-height: 1.55;
  color: #555;
  margin-top: 4px;
}

/* 하단 푸터 */
.footer-area {
  margin-top: 36px;
  text-align: center;
}

.link-btn {
  background: none;
  border: none;
  font-size: 15px;
  color: #222;
  cursor: pointer;
}

.support-text {
  font-size: 16px;
  color: #222;
  margin-bottom: 20px;
}

.lang-btn {
  background: none;
  border: none;
  font-size: 16px;
  color: #444;
  text-decoration: underline;
  cursor: pointer;
}
</style>
