<script setup>
import { reactive, ref, watch } from 'vue'

const props = defineProps({
  post: {
    type: Object,
    default: null,
  },
  categories: {
    type: Array,
    required: true,
  },
  submitLabel: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['save', 'cancel'])
const formRef = ref(null)
const form = reactive({
  title: '',
  author: '',
  category: '',
  content: '',
})

const requiredRule = (value) => Boolean(value?.trim()) || '필수 입력 항목입니다.'
const titleLengthRule = (value) => value.length <= 80 || '제목은 80자 이내로 입력해 주세요.'
const contentLengthRule = (value) => value.length <= 2000 || '내용은 2,000자 이내로 입력해 주세요.'

// 수정 페이지는 기존 글을 채우고, 작성 페이지는 빈 폼으로 시작한다.
watch(
  () => props.post,
  (post) => {
    Object.assign(form, {
      title: post?.title ?? '',
      author: post?.author ?? '',
      category: post?.category ?? props.categories[0] ?? '',
      content: post?.content ?? '',
    })
    formRef.value?.resetValidation()
  },
  { immediate: true },
)

// 폼 검증을 통과한 값만 상위 페이지에 전달해 저장하도록 한다.
async function submit() {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  emit('save', {
    title: form.title.trim(),
    author: form.author.trim(),
    category: form.category,
    content: form.content.trim(),
  })
}
</script>

<template>
  <!-- 작성과 수정 페이지가 공유하는 검증 폼 -->
  <v-card rounded="lg">
    <v-form ref="formRef" @submit.prevent="submit">
      <v-card-text class="pa-6">
        <v-text-field
          v-model="form.title"
          :rules="[requiredRule, titleLengthRule]"
          autofocus
          label="제목"
          maxlength="80"
          required
        />
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.author" :rules="[requiredRule]" label="작성자" required />
          </v-col>
          <v-col cols="12" sm="6">
            <v-select
              v-model="form.category"
              :items="categories"
              :rules="[requiredRule]"
              label="분류"
              required
            />
          </v-col>
        </v-row>
        <v-textarea
          v-model="form.content"
          :rules="[requiredRule, contentLengthRule]"
          label="내용"
          maxlength="2000"
          rows="8"
          required
        />
      </v-card-text>

      <v-divider />
      <v-card-actions class="pa-4">
        <v-spacer />
        <v-btn variant="text" @click="emit('cancel')">취소</v-btn>
        <v-btn color="primary" type="submit" variant="flat">
          {{ submitLabel }}
        </v-btn>
      </v-card-actions>
    </v-form>
  </v-card>
</template>
