<template>
  <v-alert
    v-if="isVisible"
    class="event-banner"
    closable
    close-label="추천 메시지 닫기"
    color="secondary"
    density="comfortable"
    icon="mdi-sparkles"
    role="group"
    title="오늘의 추천 메시지"
    variant="tonal"
    aria-label="오늘의 추천 메시지"
    aria-live="off"
    @click:close="isVisible = false"
  >
    {{ text }}
  </v-alert>
</template>

<script setup>
import { ref } from 'vue'

defineOptions({
  name: 'TestEvent',
})

// 닫기 동작은 이 컴포넌트에만 적용하고, 다시 마운트되면 안내를 다시 표시한다.
const isVisible = ref(true)

// 문구 내용은 부모가 시간에 따라 바꾸며, 이 컴포넌트는 표시 여부만 책임진다.
defineProps({
  text: {
    type: String,
    required: true,
  },
})
</script>

<style scoped>
.event-banner {
  border-radius: 16px;
}
</style>
