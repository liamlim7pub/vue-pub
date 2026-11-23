<template>
  <div class="test-event">
    <h2>{{ text }}</h2>
    <button @click="emit('event-occurred')">이벤트 발생</button>
  </div>
</template>
<script setup>
const emit = defineEmits(['event-occurred'])
defineOptions({
  name: 'TestEvent',
})
defineProps({
  text: {
    type: String,
    required: true,
  },
})
</script>
<style>
.test-event {
  border: 1px solid #ccc;
  padding: 1rem;
  margin-bottom: 2rem;
}
</style>
