<script setup>
import { ref, onMounted } from 'vue'

// 로고/앱 종류 ('a' | 'b' | 'c') - 반드시 하나만 활성 상태 유지
const currentApp = ref('a')

const selectApp = (app) => {
  currentApp.value = app
}

// 현재 선택된 탭 ('android' | 'ios')
const currentOs = ref('android')

// 실제 환경 판별 상태
const isAndroidEnv = ref(false)
const isIosEnv = ref(false)
const isMobileEnv = ref(false)

onMounted(() => {
  const ua = navigator.userAgent || ''
  const android = /Android/i.test(ua)
  const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

  isAndroidEnv.value = android
  isIosEnv.value = ios
  isMobileEnv.value = android || ios

  if (ios) {
    currentOs.value = 'ios'
  } else {
    currentOs.value = 'android'
  }
})

// 비활성화 조건: 모바일 환경이 감지되었는데 현재 OS가 아니면 비활성화
const isAndroidDisabled = () => isMobileEnv.value && !isAndroidEnv.value
const isIosDisabled = () => isMobileEnv.value && !isIosEnv.value

const onManualDownload = (app) => {
  console.log(`${app} 수동 다운로드 실행`)
}

const openPermissionModal = () => {
  console.log(`${currentApp.value} / ${currentOs.value} 권한 안내 모달 오픈`)
}
</script>

<template>
  <div class="install-page">
    <!-- 1. 로고 영역 (A / B / C) -->
    <header class="logo-area">
      <div class="logo-box" :class="`logo-${currentApp}`">
        <span v-if="currentApp === 'a'">A 로고</span>
        <span v-else-if="currentApp === 'b'">B 로고</span>
        <span v-else>C 로고</span>
      </div>
    </header>

    <!-- 2. OS 탭 (실제 환경에 맞는 버튼만 활성화, 반대 OS는 disabled) -->
    <div class="os-tabs" role="tablist">
      <button
        type="button"
        role="tab"
        :aria-selected="currentOs === 'android'"
        :disabled="isAndroidDisabled()"
        :class="{ active: currentOs === 'android', disabled: isAndroidDisabled() }"
        @click="currentOs = 'android'"
      >
        Android
      </button>

      <button
        type="button"
        role="tab"
        :aria-selected="currentOs === 'ios'"
        :disabled="isIosDisabled()"
        :class="{ active: currentOs === 'ios', disabled: isIosDisabled() }"
        @click="currentOs = 'ios'"
      >
        iOS
      </button>
    </div>

    <!-- 3. 1차: 로고(A/B/C) / 2차: OS(android/ios) 템플릿 분기 -->
    <main class="content">
      <!-- A 로고 -->
      <template v-if="currentApp === 'a'">
        <template v-if="currentOs === 'android'">
          <section class="info">
            <h3>지원가능 OS</h3>
            <p>5.0 이상</p>
            <p>* 회사 보안 정책에 의해 서비스 이용이 제한될 수 있습니다.</p>
            <p>* 컨테이너에서는 설치가 불가능합니다.</p>
          </section>
          <div class="actions">
            <button type="button" class="btn-primary" @click="onManualDownload('a')">
              수동 다운로드
            </button>
            <a class="btn-primary" href="https://play.google.com" target="_blank" rel="noopener">
              Google Play Store
            </a>
            <p class="tip">
              설치에 이상이 있는 경우, 설정 &gt; 보안 &gt; 출처를 알 수 없는 앱 설치를 체크하시면 설치 가능합니다.
            </p>
          </div>
        </template>

        <template v-else>
          <section class="info">
            <h3>지원가능 OS</h3>
            <p>iOS 15.0 이상</p>
            <p>* 회사 보안 정책에 의해 서비스 이용이 제한될 수 있습니다.</p>
          </section>
          <div class="actions">
            <a class="btn-primary" href="https://apps.apple.com" target="_blank" rel="noopener">
              App Store
            </a>
            <p class="tip">App Store에서 바로 설치해 주세요.</p>
          </div>
        </template>
      </template>

      <!-- B 로고 -->
      <template v-else-if="currentApp === 'b'">
        <template v-if="currentOs === 'android'">
          <section class="info">
            <h3>지원가능 OS</h3>
            <p>8.0 이상</p>
            <p>* B 앱 Android 안내 문구입니다.</p>
          </section>
          <div class="actions">
            <button type="button" class="btn-primary" @click="onManualDownload('b')">
              수동 다운로드
            </button>
            <a class="btn-primary" href="https://play.google.com" target="_blank" rel="noopener">
              Google Play Store
            </a>
          </div>
        </template>

        <template v-else>
          <section class="info">
            <h3>지원가능 OS</h3>
            <p>iOS 16.0 이상</p>
            <p>* B 앱 iOS 안내 문구입니다.</p>
          </section>
          <div class="actions">
            <a class="btn-primary" href="https://apps.apple.com" target="_blank" rel="noopener">
              App Store
            </a>
          </div>
        </template>
      </template>

      <!-- C 로고 -->
      <template v-else>
        <template v-if="currentOs === 'android'">
          <section class="info">
            <h3>지원가능 OS</h3>
            <p>9.0 이상</p>
            <p>* C 앱 Android 안내 문구입니다.</p>
          </section>
          <div class="actions">
            <a class="btn-primary" href="https://play.google.com" target="_blank" rel="noopener">
              Google Play Store
            </a>
          </div>
        </template>

        <template v-else>
          <section class="info">
            <h3>지원가능 OS</h3>
            <p>iOS 16.0 이상</p>
            <p>* C 앱 iOS 안내 문구입니다.</p>
          </section>
          <div class="actions">
            <a class="btn-primary" href="https://apps.apple.com" target="_blank" rel="noopener">
              App Store
            </a>
          </div>
        </template>
      </template>

      <!-- 앱 접근 권한 안내 (모달 트리거) -->
      <div class="permission-trigger">
        <button type="button" class="link-btn" @click="openPermissionModal">
          [앱 접근 권한 안내]
        </button>
      </div>
    </main>

    <hr class="divider" />

    <!-- 4. 하단 고정 영역 -->
    <footer class="footer">
      <p>고객센터 1661-3311 (2&gt;3&gt;4 또는 말로 하는 ARS)</p>
      <a href="#en">English</a>
    </footer>

    <!-- [퍼블 UI 확인용 테스트 레이어] 운영 배포 시 제거 -->
    <aside class="pub-test-layer" aria-label="퍼블 UI 확인용 테스트 버튼">
      <span class="pub-test-title">로고 테스트 (항상 1개만 true)</span>
      <div class="pub-test-btns">
        <button
          type="button"
          :aria-pressed="currentApp === 'a'"
          :disabled="currentApp === 'a'"
          :class="{ active: currentApp === 'a' }"
          @click="selectApp('a')"
        >
          [A버튼] {{ currentApp === 'a' ? 'true' : 'false' }}
        </button>
        <button
          type="button"
          :aria-pressed="currentApp === 'b'"
          :disabled="currentApp === 'b'"
          :class="{ active: currentApp === 'b' }"
          @click="selectApp('b')"
        >
          [B버튼] {{ currentApp === 'b' ? 'true' : 'false' }}
        </button>
        <button
          type="button"
          :aria-pressed="currentApp === 'c'"
          :disabled="currentApp === 'c'"
          :class="{ active: currentApp === 'c' }"
          @click="selectApp('c')"
        >
          [C버튼] {{ currentApp === 'c' ? 'true' : 'false' }}
        </button>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.install-page {
  max-width: 480px;
  margin: 0 auto;
  padding: 24px 16px;
}

.logo-area {
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
}

.os-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 24px;
}

.os-tabs button {
  padding: 12px;
  border: 1px solid #222;
  background: #fff;
  cursor: pointer;
}

.os-tabs button.active {
  font-weight: 700;
  background: #f5f5f5;
}

.os-tabs button:disabled,
.os-tabs button.disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 16px;
}

.btn-primary {
  display: block;
  text-align: center;
  padding: 14px;
  background: #232c47;
  color: #fff;
  text-decoration: none;
  border: none;
}

.permission-trigger {
  margin-top: 28px;
  text-align: center;
}

.link-btn {
  background: none;
  border: none;
  text-decoration: underline;
  cursor: pointer;
}

.divider {
  margin: 20px 0;
}

.footer {
  text-align: center;
}

/* 퍼블 UI 확인용 테스트 레이어 */
.pub-test-layer {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px;
  border-radius: 8px;
  background: rgba(17, 24, 39, 0.92);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.pub-test-title {
  font-size: 11px;
  color: #d1d5db;
  text-align: center;
}

.pub-test-btns {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pub-test-btns button {
  padding: 6px 10px;
  font-size: 12px;
  text-align: left;
  color: #fff;
  background: #374151;
  border: 1px solid #4b5563;
  border-radius: 4px;
  cursor: pointer;
}

.pub-test-btns button.active,
.pub-test-btns button:disabled {
  background: #2563eb;
  border-color: #60a5fa;
  color: #fff;
  opacity: 1;
  font-weight: 700;
  cursor: default;
}
</style>
