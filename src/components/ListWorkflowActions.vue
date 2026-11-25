<script setup>
import { nextTick, ref } from 'vue'

defineOptions({ name: 'ListWorkflowActions' })

const emit = defineEmits(['owner-change', 'period-change'])

const owners = ['전체 담당자', '민지', '도윤', '서연', '지훈', '하늘']
const periods = [
  { title: '전체 기간', value: 'all' },
  { title: '최근 7일', value: 'week' },
  { title: '최근 30일', value: 'month' },
]
const selectedOwner = ref('전체 담당자')
const selectedPeriod = ref('all')
const draftPeriod = ref('all')
const periodTrigger = ref(null)
const isPeriodDialogOpen = ref(false)
const isSnackbarVisible = ref(false)
const notification = ref('')

function showExportNotice() {
  notification.value = '내보내기 버튼 예제입니다. 실제 파일은 생성하지 않습니다.'
  isSnackbarVisible.value = true
}

function selectOwner(owner) {
  selectedOwner.value = owner
  emit('owner-change', owner === '전체 담당자' ? '' : owner)
}

function openPeriodDialog(event) {
  // Dialog를 상태로 직접 열기 때문에 activator를 별도로 저장해 닫힌 뒤 포커스를 복귀한다.
  periodTrigger.value = event.currentTarget
  draftPeriod.value = selectedPeriod.value
  isPeriodDialogOpen.value = true
}

async function restorePeriodFocus() {
  await nextTick()
  if (periodTrigger.value?.isConnected) {
    periodTrigger.value.focus()
  }
}

function applyPeriod() {
  selectedPeriod.value = draftPeriod.value
  emit('period-change', selectedPeriod.value)
  isPeriodDialogOpen.value = false
}
</script>

<template>
  <div class="list-workflow-actions">
    <v-btn prepend-icon="mdi-download-outline" variant="text" @click="showExportNotice">
      내보내기
    </v-btn>

    <v-btn
      class="period-action"
      color="primary"
      prepend-icon="mdi-calendar-range"
      rounded="lg"
      variant="tonal"
      @click="openPeriodDialog"
    >
      기간 설정
    </v-btn>

    <v-menu>
      <template #activator="{ props }">
        <v-btn
          v-bind="props"
          append-icon="mdi-chevron-down"
          prepend-icon="mdi-account-outline"
          variant="text"
        >
          {{ selectedOwner }}
        </v-btn>
      </template>
      <v-list aria-label="담당자 선택" density="comfortable">
        <v-list-item
          v-for="owner in owners"
          :key="owner"
          :active="owner === selectedOwner"
          :title="owner"
          @click="selectOwner(owner)"
        />
      </v-list>
    </v-menu>
  </div>

  <v-dialog
    v-model="isPeriodDialogOpen"
    aria-labelledby="workflow-period-title"
    max-width="440"
    @after-leave="restorePeriodFocus"
  >
    <v-card rounded="xl">
      <v-card-text class="pa-6">
        <h2 id="workflow-period-title" class="text-h6 font-weight-bold">요청 기간 선택</h2>
        <p class="text-body-2 text-medium-emphasis mt-2">목록에 표시할 요청 기간을 선택하세요.</p>
        <v-radio-group v-model="draftPeriod" class="mt-4" label="요청 기간">
          <v-radio
            v-for="period in periods"
            :key="period.value"
            :label="period.title"
            :value="period.value"
          />
        </v-radio-group>
      </v-card-text>
      <v-card-actions class="pa-4">
        <v-spacer />
        <v-btn rounded="lg" variant="text" @click="isPeriodDialogOpen = false">취소</v-btn>
        <v-btn color="primary" rounded="lg" @click="applyPeriod">적용</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>

  <v-snackbar
    v-model="isSnackbarVisible"
    :timeout="3500"
    aria-live="polite"
    color="surface-variant"
    role="status"
  >
    {{ notification }}
    <template #actions>
      <v-btn
        aria-label="알림 닫기"
        icon="mdi-close"
        variant="text"
        @click="isSnackbarVisible = false"
      />
    </template>
  </v-snackbar>
</template>

<style scoped>
.list-workflow-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;
}

.list-workflow-actions :deep(.v-btn) {
  min-height: 42px;
  padding-inline: 14px;
}

.period-action {
  box-shadow: inset 0 0 0 1px rgba(var(--v-theme-primary), 0.12);
}

.list-workflow-actions :deep(.v-btn:hover) {
  transform: translateY(-1px);
}

.list-workflow-actions :deep(.v-btn) {
  transition:
    transform 160ms ease,
    background-color 160ms ease,
    box-shadow 160ms ease;
}

@media (max-width: 600px) {
  .list-workflow-actions {
    justify-content: flex-start;
  }
}
</style>
