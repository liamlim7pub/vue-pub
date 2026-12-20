<script setup>
defineProps({
  meetingStarted: {
    type: Boolean,
    required: true,
  },
  selectedCountry: {
    type: String,
    required: true,
  },
  meetingCountries: {
    type: Array,
    required: true,
  },
  selectedCountryPhoneNumbers: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['update:selectedCountry'])
</script>

<template>
  <section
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
            목록에서 이용할 번호를 확인해 주세요. 무료 표시가 있는 번호는 무료로 이용할 수 있습니다.
          </p>
        </li>
        <li>
          <p>
            선택한 번호로 전화한 뒤, 음성 안내에 따라 회의 참석 정보를 입력하면 회의에 연결됩니다.
          </p>
        </li>
      </ol>

      <div class="country-selection">
        <v-select
          :model-value="selectedCountry"
          :items="meetingCountries"
          label="국가 선택"
          variant="outlined"
          @update:model-value="emit('update:selectedCountry', $event)"
        />

        <ul
          v-if="selectedCountry"
          class="phone-number-list"
          :aria-label="`${selectedCountry} 회의 참석 전화번호`"
        >
          <li v-for="phone in selectedCountryPhoneNumbers" :key="phone.number">
            <span>{{ phone.country }} {{ phone.code }} {{ phone.number }}</span>
            <v-chip v-if="phone.free" color="success" size="small" variant="tonal"> 무료 </v-chip>
          </li>
        </ul>
      </div>
    </template>

    <template v-else>
      <p class="text-body-1" role="status">안내문구</p>
      <v-btn class="mt-6" color="primary">새로고침</v-btn>
    </template>
  </section>
</template>

<style scoped>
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
</style>
