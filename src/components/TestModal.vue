<template>
  <div v-if="isModalVisible" class="modal">
    <div class="inner">
      <h3>상세정보</h3>
      <p>{{ selectedMovie.title }}</p>
      <p>{{ selectedMovie.releaseYear }}, {{ selectedMovie.genre }}</p>
      <button @click="emit('close-modal')">닫기</button>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['close-modal'])

defineOptions({
  name: 'TestModal',
})
defineProps({
  movieData: {
    type: Array,
    required: true,
  },
  isModalVisible: {
    type: Boolean,
    required: true,
  },
  selectedMovie: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  .inner {
    background-color: #fff;
    padding: 2rem;
    border-radius: 8px;
    text-align: center;
  }
}
</style>
