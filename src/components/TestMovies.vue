<template>
  <h1>영화정보</h1>
  <div v-for="(movie) in movieData" :key="movie.id" class="movie-info-container">
    <figure class="movie-poster">
      <img :src="movie.poster" :alt="movie.title" />
    </figure>
    <div class="movie-info">
      <h3 class="movie-title" :style="movie.textColor">{{ movie.title }}</h3>
      <p>개봉: {{ movie.releaseYear }}</p>
      <p>장르: {{ movie.genre }}</p>
      <button @click="emit('increment-likes', movie.id)">좋아요</button> <span>{{ movie.likes }}</span>
      <p><button @click="emit('show-modal', movie.id)">상세보기</button></p>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['increment-likes', 'show-modal'])

defineOptions({
  name: 'TestMovies',
})
defineProps({
  movieData: {
    type: Array,
    required: true,
  },
})
</script>

<style scoped>
.movie-info-container {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  border: 1px solid #ccc;
  padding: 1rem;
  margin-bottom: 2rem;
}
.movie-poster {
  width: 200px;
  height: auto;
  margin-bottom: 1rem;
  img {
    width: 100%;
    height: auto;
  }
}
.movie-title {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}
</style>
