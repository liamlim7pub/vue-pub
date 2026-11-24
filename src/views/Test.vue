<template>
  <Navbar />
  <Event :text="text[eventTextNum]" />
  {{ eventTextNum }}
  <Searchbar :movie-data="movieDataTemp" @search-movie="handleSearch($event)" />
  <button @click="showAllMovies">전체보기</button>
  <Moves :movie-data="movieDataTemp" @show-modal="showModal" @increment-likes="incrementLikes" />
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

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import initialMovieData from '../data/movieData.js'
import Navbar from '../components/TestNavbar.vue'
import Modal from '../components/TestModal.vue'
import Event from '../components/TestEvent.vue'
import Moves from '../components/TestMovies.vue'
import Searchbar from '../components/TestSearch.vue'

// <script setup>에서는 파일명 대신 지정할 컴포넌트 이름만 defineOptions로 설정한다.
defineOptions({ name: 'MovieInfo' })

// Options API의 data() 대신 ref()로 상태를 만들며 템플릿에서는 .value 없이 접근한다.
const movieData = ref([...initialMovieData])
const movieDataTemp = ref([...movieData.value])
const isModalVisible = ref(false)
const selectedMovie = ref(null)
const text = [
  '이벤트 테스트 1111',
  '이벤트 테스트 2222',
  '이벤트 테스트 3333',
  '이벤트 테스트 4444',
  '이벤트 테스트 5555',
]
const eventTextNum = ref(0)

// mounted/unmounted 옵션을 Composition API 생명주기 훅으로 바꿔 타이머를 안전하게 관리한다.
let intervalId

onMounted(() => {
  intervalId = setInterval(() => {
    eventTextNum.value = (eventTextNum.value + 1) % text.length
  }, 1000)
})

onUnmounted(() => {
  clearInterval(intervalId)
})

function incrementLikes(id) {
  const movie = movieData.value.find((item) => item.id === id)
  if (movie) movie.likes++
}

function showModal(id) {
  selectedMovie.value = movieData.value.find((movie) => movie.id === id) ?? null
  isModalVisible.value = selectedMovie.value !== null
}

function handleSearch(searchQuery) {
  // 검색 결과만 별도 반응형 배열에 저장해 원본 영화 목록을 보존한다.
  movieDataTemp.value = movieData.value.filter((movie) => movie.title.includes(searchQuery))
}

function showAllMovies() {
  movieDataTemp.value = [...movieData.value]
}
</script>

<style></style>
