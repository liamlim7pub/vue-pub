<template>
  <div class="test-event" :class="{ show: isVisible }">
    <h2>{{ text }}</h2>
    <button @click="isVisible = false">닫기</button>
  </div>
</template>

<script setup>
  defineOptions({
    name: 'TestEvent',
    data() {
      return {
        isVisible: true,
      }
    },
  })

  defineProps({
    text: {
      type: String,
      required: true,
    },
  })
</script>

<style scoped>
  .test-event {
    display: none;
    padding: 1rem;
    margin-bottom: 2rem;
    background-color: #f5f5f5;
    button {
      background-color: #007bff;
      color: #fff;
      border: none;
      padding: 0.5rem 1rem;
      cursor: pointer;
    }
  }
  .show { 
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
</style>
