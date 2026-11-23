<template>
  <Navbar />
  <Event :text="text" @event-occurred="console.log('이벤트 발생!')" />
  <Moves :movie-data="movieData" @show-modal="showModal" @increment-likes="incrementLikes" />
  <!-- <h1>영화정보</h1>
  <div v-for="(movie, index) in movieData" :key="index" class="movie-info-container">
    <figure class="movie-poster">
      <img :src="movie.poster" :alt="movie.title" />
    </figure>
    <div class="movie-info">
      <h3 class="movie-title" :style="movie.textColor">{{ movie.title }}</h3>
      <p>개봉: {{ movie.releaseYear }}</p>
      <p>장르: {{ movie.genre }}</p>
      <button @click="emit('increment-likes', index)">좋아요</button> <span>{{ movie.likes }}</span>
      <p><button @click="emit('show-modal', index)">상세보기</button></p>
    </div>
  </div> -->

  <Modal
    :movie-data="movieData"
    :is-modal-visible="isModalVisible"
    :selected-movie="selectedMovie"
    @close-modal="isModalVisible = false"
  />
</template>
<script>
import movieData from '../data/movieData.js'
import Navbar from '../components/TestNavbar.vue'
import Modal from '../components/TestModal.vue'
import Event from '../components/TestEvent.vue'
import Moves from '../components/TestMovies.vue'

export default {
  name: 'MovieInfo',
  components: {
    Navbar: Navbar,
    Modal: Modal,
    Event: Event,
    Moves: Moves,
  },
  data() {
    return {
      movieData: movieData,
      isModalVisible: false,
      selectedMovie: null,
      text: '이벤트 테스트 2222',
    }
  },
  methods: {
    incrementLikes(i) {
      this.movieData[i].likes++
    },
    showModal(i) {
      this.selectedMovie = this.movieData[i]
      this.isModalVisible = true
    },
  },
}
</script>

<style></style>
