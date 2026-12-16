<template>
  <v-text-field
    ref="textFieldRef"
    :model-value="model"
    :aria-controls="props.resultsId"
    :aria-expanded="String(props.expanded)"
    label="이름 또는 이메일 검색"
    placeholder="이름 또는 이메일로 검색"
    prepend-inner-icon="mdi-magnify"
    variant="outlined"
    density="comfortable"
    hide-details
    clearable
    @update:model-value="updateModel"
  />
</template>

<script setup>
import { computed, ref } from 'vue'

const model = defineModel({ type: String, default: '' })
const props = defineProps({
  expanded: {
    type: Boolean,
    default: false,
  },
  resultsId: {
    type: String,
    required: true,
  },
})
const textFieldRef = ref(null)

// 검색 메뉴가 입력란을 기준으로 배치되도록 실제 요소를 부모에 노출합니다.
const target = computed(() => textFieldRef.value?.$el ?? null)

defineExpose({ target })

const updateModel = (value) => {
  model.value = value ?? ''
}
</script>
