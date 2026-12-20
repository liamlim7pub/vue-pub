<script setup>
const props = defineProps({
  user: {
    type: Object,
    required: true,
  },
  hasPhoneNumber: {
    type: Boolean,
    required: true,
  },
})
</script>

<template>
  <section
    id="call-out-panel"
    class="tab-content"
    role="tabpanel"
    aria-labelledby="call-out-tab"
    tabindex="0"
  >
    <p class="text-body-1 mb-6">전화를 걸어 회의에 참석합니다.</p>

    <ul class="account-details" aria-label="사용자 정보">
      <li class="account-details__item">
        <span class="sr-only">로그인 아이디: </span>{{ props.user.loginId }}
      </li>
      <li class="account-details__item">
        <span class="sr-only">등록된 전화번호: </span>
        <span v-if="props.hasPhoneNumber">{{ props.user.phoneNumber }}</span>
        <span v-else role="status">등록된 전화번호가 없습니다.</span>
      </li>
    </ul>

    <p v-if="!props.hasPhoneNumber" id="phone-notice" class="phone-notice">안내문구 안내문구</p>

    <v-btn
      class="mt-6"
      color="primary"
      :disabled="!props.hasPhoneNumber"
      :aria-describedby="!props.hasPhoneNumber ? 'phone-notice' : undefined"
    >
      전화걸기
    </v-btn>
  </section>
</template>

<style scoped>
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
</style>
