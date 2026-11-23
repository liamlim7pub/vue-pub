<template>
  <Navbar />
  <Event :text="text" />
  <Searchbar
    :movie-data="movieDataTemp"
    @search-movie="handleSearch($event)"
  />
  <button @click="showAllMovies">전체보기</button>
  <Moves 
    :movie-data="movieDataTemp" 
    @show-modal="showModal" 
    @increment-likes="incrementLikes" 
  />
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
  import Searchbar from '../components/TestSearch.vue'

  export default {
    name: 'MovieInfo',
    components: {
      Navbar: Navbar,
      Modal: Modal,
      Event: Event,
      Moves: Moves,
      Searchbar: Searchbar,
    },
    data() {
      return {
        movieData: movieData,
        movieDataTemp: [...movieData],
        isModalVisible: false,
        selectedMovie: null,
        text: '이벤트 테스트 2222',
      }
    },
    methods: {
      // incrementLikes(id) {
      //   // this.movieData[i].likes++
        
      //   this.movieData.find(move => {
      //     if (move.id === id) {
      //       move.likes++
      //     }
      //   })
      // },
      incrementLikes(id) {
        const movie = this.movieData.find(movie => movie.id === id)
        if (movie) {
          movie.likes++
        }
      },
      showModal(id) {
        this.selectedMovie = this.movieData.find(movie => movie.id === id)
        this.isModalVisible = true
      },
      handleSearch(searchQuery) {
        // 영화 제목이 searchQuery를 포함하는 경우에만 필터링된 데이터를 movieDataTemp에 저장
        this.movieDataTemp = this.movieData.filter((movie) => {
          return movie.title.includes(searchQuery)
        })
      },
      showAllMovies() {
        this.movieDataTemp = [...this.movieData]
      }
    },
  }
</script>

<style>


</style>
