<script setup>
defineOptions({ name: 'ListWorkflowDetailDialog' })

// v-model은 열림 상태를, record prop은 선택된 상세 데이터를 부모와 주고받는다.
const isOpen = defineModel({ type: Boolean, required: true })
const emit = defineEmits(['after-leave'])

defineProps({
  record: {
    type: Object,
    default: null,
  },
})

function closeDialog() {
  isOpen.value = false
}
</script>

<template>
  <v-dialog
    v-model="isOpen"
    aria-labelledby="request-detail-title"
    max-width="640"
    @after-leave="emit('after-leave')"
  >
    <v-card v-if="record" rounded="xl">
      <v-card-text class="pa-6 pa-md-8">
        <div class="detail-heading">
          <div class="detail-heading__main">
            <div class="detail-heading__title">
              <p class="text-overline text-primary font-weight-bold">{{ record.requestNo }}</p>
              <h2 id="request-detail-title" class="text-h5 font-weight-bold">
                {{ record.title }}
              </h2>
            </div>
            <v-chip class="detail-status" color="primary" size="small" variant="tonal">
              {{ record.status }}
            </v-chip>
          </div>
        </div>

        <p class="text-body-1 detail-description">{{ record.description }}</p>

        <dl class="detail-grid">
          <div>
            <dt>요청자</dt>
            <dd>{{ record.user }}</dd>
          </div>
          <div>
            <dt>소속 부서</dt>
            <dd>{{ record.department }}</dd>
          </div>
          <div>
            <dt>요청 일시</dt>
            <dd>{{ record.requestedAt }}</dd>
          </div>
          <div>
            <dt>담당자</dt>
            <dd>{{ record.owner }}</dd>
          </div>
        </dl>
      </v-card-text>

      <v-card-actions class="px-6 pb-6">
        <v-spacer />
        <!-- 부모가 named slot으로 닫기 동작을 바꾸지 않으면 기본 버튼을 제공한다. -->
        <slot name="actions" :close="closeDialog">
          <v-btn color="primary" rounded="lg" variant="flat" @click="closeDialog">닫기</v-btn>
        </slot>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.detail-heading {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.detail-heading__main {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex: 1;
  min-width: 0;
  gap: 16px;
}

.detail-heading__title {
  min-width: 0;
}

.detail-heading h2 {
  overflow-wrap: anywhere;
}

.detail-status {
  flex: 0 0 max-content;
  width: max-content;
  max-width: none;
  white-space: nowrap;
}

.detail-description {
  padding: 20px;
  margin-top: 24px;
  line-height: 1.8;
  border-radius: 12px;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.16);
  background: rgb(var(--v-theme-surface));
  color: rgb(var(--v-theme-on-surface));
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin-top: 24px;
}

.detail-grid dt {
  margin-bottom: 6px;
  color: rgb(var(--v-theme-on-surface));
  font-size: 0.875rem;
  font-weight: 500;
}

.detail-grid dd {
  margin: 0;
  font-weight: 600;
}

@media (max-width: 600px) {
  .detail-heading__main {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>
