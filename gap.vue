


<script setup>
import { computed } from 'vue'

const props = defineProps({
gap: {
type: [Number, String],
default: 16,
},
})

const gapStyle = computed(() => {
const value = typeof props.gap === 'number' ? ${props.gap}px : props.gap
return {
'--content-gap': value,
}
})
</script>

<template>
<div class="content-area" :style="gapStyle">
<slot />
</div>
</template>

<style scoped>
.content-area {
display: flex;
flex-direction: column;
gap: var(--content-gap, 16px);
}
</style>


<script setup>
import ContentArea from './ContentArea.vue'
</script>

<template>
<!-- 숫자로 전달 -> 24px -->
<ContentArea :gap="24">
<div>첫 번째 블록</div>
<div>두 번째 블록</div>
<div>세 번째 블록</div>
</ContentArea>

<!-- 문자열 또는 CSS 변수로 전달 -->
<ContentArea gap="12px">
<div>항목 A</div>
<div>항목 B</div>
</ContentArea>

<!-- 기본값(16px) 사용 -->
<ContentArea>
<div>기본 간격 블록 1</div>
<div>기본 간격 블록 2</div>
</ContentArea>
</template>

