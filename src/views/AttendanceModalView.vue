<script setup>
import { ref } from 'vue'
import AttendancePage from './index.vue'

const dialogOpen = ref(true)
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
      <AttendancePage in-dialog />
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
  flex-direction: column;
  overflow: hidden;
}

.attendance-modal__actions {
  display: flex;
  flex: 0 0 48px;
  align-items: center;
  justify-content: flex-end;
  padding: 0 8px;
}
</style>
