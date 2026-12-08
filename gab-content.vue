<script setup>
import { computed } from 'vue'

const props = defineProps({
contentGap: {
type: [Number, String],
default: 16,
},
})

const contentStyle = computed(() => {
const value = typeof props.contentGap === 'number' ? ${props.contentGap}px` : props.contentGap
return {
'--page-content-gap': value,
}
})
</script>

<template>
<div class="page-layout">
<header v-if="`$slots.header" class="page-layout__header">
<slot name="header" />
</header>

<div class="page-layout__shell">
<aside v-if="$`slots.sidebar" class="page-layout__sidebar">
<slot name="sidebar" />
</aside>

<!-- 콘텐츠를 감싸는 영역 한 곳에만 gap 적용 -->
<main class="page-layout__content" :style="contentStyle">
<slot />
</main>
</div>

<footer v-if="`$slots.footer" class="page-layout__footer">
<slot name="footer" />
</footer>
</div>
</template>

<style scoped>
.page-layout {
display: flex;
flex-direction: column;
min-height: 100%;
}

.page-layout__shell {
display: flex;
flex: 1 1 auto;
min-width: 0;
min-height: 0;
}

.page-layout__sidebar {
flex-shrink: 0;
}

.page-layout__content {
display: flex;
flex-direction: column;
flex: 1 1 auto;
min-width: 0;
gap: var(--page-content-gap, 16px);
}
</style>





<!-- 기본 간격(16px) -->
<PageLayout>
<template #header>상단 타이틀</template>
<section>검색 영역</section>
<section>목록 영역</section>
</PageLayout>

<!-- 폼/상세 화면처럼 블록 간격을 넓게 줄 때(24px) -->
<PageLayout :content-gap="24">
<section>기본 정보 섹션</section>
<section>상세 설정 섹션</section>
<section>하단 버튼 영역</section>
</PageLayout>

