<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import initialMovieData from '../data/movieData.js'
import Modal from '../components/TestModal.vue'
import Event from '../components/TestEvent.vue'
import Moves from '../components/TestMovies.vue'
import Searchbar from '../components/TestSearch.vue'

// <script setup>에서는 파일명 대신 지정할 컴포넌트 이름만 defineOptions로 설정한다.
defineOptions({ name: 'MovieInfo' })

// 목업 원본 배열을 복사해 화면 상태로 사용하므로 좋아요 변경이 가져온 원본에 영향을 주지 않는다.
const movieData = ref(initialMovieData.map((movie) => ({ ...movie })))
// 검색 결과만 별도 배열로 관리해 검색 후 전체 목록으로 쉽게 되돌린다.
const movieDataTemp = ref([...movieData.value])
const isModalVisible = ref(false)
const selectedMovie = ref(null)
// 다이얼로그에 activator 슬롯을 사용하지 않으므로, 닫힌 뒤 포커스를 돌려줄 버튼을 직접 보관한다.
const modalTrigger = ref(null)
// 안내 문구를 일정 간격으로 바꾸되, 자동 갱신 내용이 스크린리더를 반복 방해하지 않도록 한다.
const text = [
  '이벤트 테스트 1111',
  '이벤트 테스트 2222',
  '이벤트 테스트 3333',
  '이벤트 테스트 4444',
  '이벤트 테스트 5555',
]
const eventTextNum = ref(0)
// 좋아요 합계를 별도로 저장하지 않고 영화별 상태에서 계산해 값이 어긋나지 않게 한다.
const totalLikes = computed(() => movieData.value.reduce((sum, movie) => sum + movie.likes, 0))

// Composition API 생명주기 훅으로 타이머를 시작하고 페이지를 떠날 때 정리한다.
let intervalId

onMounted(() => {
  intervalId = setInterval(() => {
    eventTextNum.value = (eventTextNum.value + 1) % text.length
  }, 4000)
})

onUnmounted(() => {
  clearInterval(intervalId)
})

function incrementLikes(id) {
  const movie = movieData.value.find((item) => item.id === id)
  if (movie) movie.likes++
}

function showModal(id, triggerElement) {
  // 선택된 영화가 존재할 때만 다이얼로그를 열어 잘못된 ID로 빈 상세 화면이 열리지 않게 한다.
  selectedMovie.value = movieData.value.find((movie) => movie.id === id) ?? null
  modalTrigger.value = selectedMovie.value ? triggerElement : null
  isModalVisible.value = selectedMovie.value !== null
}

function restoreModalFocus() {
  const trigger = modalTrigger.value
  modalTrigger.value = null

  // 전환이 끝난 뒤 포커스를 옮겨 닫히는 오버레이가 포커스를 다시 가져가지 않게 한다.
  if (trigger?.isConnected) trigger.focus({ preventScroll: true })
}

function handleSearch(searchQuery) {
  // 대소문자와 앞뒤 공백을 정규화해 제목 일부로 검색한다.
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('ko-KR')
  movieDataTemp.value = movieData.value.filter((movie) =>
    movie.title.toLocaleLowerCase('ko-KR').includes(normalizedQuery),
  )
}

function showAllMovies() {
  // 전체보기는 검색 결과를 초기화하고 원본 목록의 현재 좋아요 상태를 유지한다.
  movieDataTemp.value = [...movieData.value]
}
</script>

<template>
  <v-container class="movie-page py-8 py-md-12">
    <header class="movie-hero">
      <div class="movie-hero__copy">
        <v-chip
          class="mb-4"
          color="white"
          prepend-icon="mdi-movie-open"
          size="small"
          variant="tonal"
        >
          MOVIE COLLECTION
        </v-chip>
        <h1 class="text-h3 text-md-h2 font-weight-bold">오늘의 영화 탐색</h1>
        <p class="text-body-1 mt-3">
          마음에 드는 작품을 찾아보고, 좋아요와 상세 정보도 확인해 보세요.
        </p>
      </div>

      <div class="movie-hero__stats" role="group" aria-label="영화 목록 통계">
        <div>
          <span class="text-h4 font-weight-bold">{{ movieData.length }}</span>
          <span class="text-caption">전체 작품</span>
        </div>
        <v-divider vertical />
        <div>
          <span class="text-h4 font-weight-bold">{{ totalLikes }}</span>
          <span class="text-caption">받은 좋아요</span>
        </div>
      </div>
    </header>

    <!-- Vuetify Alert의 제목과 닫기 버튼으로 순환 안내를 눈에 잘 띄게 표시한다. -->
    <Event class="movie-event" :text="text[eventTextNum]" />

    <v-card class="movie-toolbar mb-8" rounded="xl">
      <v-card-text class="pa-4 pa-md-6">
        <div class="movie-toolbar__heading">
          <div>
            <p class="text-overline text-primary font-weight-bold mb-1">YOUR LIBRARY</p>
            <h2 class="text-h5 font-weight-bold">영화 목록</h2>
          </div>
          <v-chip color="primary" prepend-icon="mdi-filmstrip-box-multiple" variant="tonal">
            {{ movieDataTemp.length }}편 표시 중
          </v-chip>
        </div>

        <!-- 검색과 초기화 컨트롤을 한 카드에 배치해 목록 조작을 한곳에서 제공한다. -->
        <Searchbar class="movie-search" :movie-data="movieDataTemp" @search-movie="handleSearch" />
        <div class="movie-toolbar__actions">
          <v-btn prepend-icon="mdi-refresh" rounded="lg" variant="text" @click="showAllMovies">
            전체보기
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <v-btn @click="showModal(movieData[0].id, $event.currentTarget)">
      상세 보기 포커스 테스트
    </v-btn>

    <!-- 영화 카드 목록은 반응형 Vuetify grid와 자식 컴포넌트에서 관리한다. -->
    <Moves :movie-data="movieDataTemp" @show-modal="showModal" @increment-likes="incrementLikes" />

    <!-- Vuetify가 포커스 트랩과 ESC 닫기를 처리하며, 닫힌 뒤에는 실행한 상세 버튼으로 포커스를 복귀한다. -->
    <Modal
      :is-modal-visible="isModalVisible"
      :selected-movie="selectedMovie"
      @close-modal="isModalVisible = false"
      @after-close="restoreModalFocus"
    />
  </v-container>
</template>

<style scoped>
.movie-page {
  max-width: 1180px;
}

.movie-hero {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 28px;
  padding: clamp(28px, 5vw, 52px);
  overflow: hidden;
  border-radius: 28px;
  background:
    radial-gradient(circle at 88% 18%, rgb(183 148 244 / 44%), transparent 28%),
    linear-gradient(125deg, #17132d 0%, #33245c 55%, #634c91 100%);
  color: #fff;
  box-shadow: 0 24px 60px rgb(34 24 65 / 18%);
}

.movie-hero__copy {
  max-width: 650px;
}

.movie-hero__copy h1 {
  letter-spacing: -0.04em;
}

.movie-hero__copy > p {
  color: rgb(255 255 255 / 78%);
}

.movie-hero__stats {
  display: flex;
  align-items: center;
  gap: 22px;
  flex: 0 0 auto;
  padding: 18px 22px;
  border: 1px solid rgb(255 255 255 / 18%);
  border-radius: 18px;
  background: rgb(255 255 255 / 9%);
  backdrop-filter: blur(12px);
}

.movie-hero__stats > div {
  display: grid;
  justify-items: center;
  gap: 2px;
}

.movie-hero__stats .text-caption {
  color: rgb(255 255 255 / 72%);
}

.movie-event {
  margin-bottom: 24px;
}

.movie-toolbar {
  border: 1px solid rgb(var(--v-theme-primary), 0.1);
}

.movie-toolbar__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.movie-search {
  max-width: 680px;
}

.movie-toolbar__actions {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 700px) {
  .movie-hero {
    align-items: flex-start;
    flex-direction: column;
  }

  .movie-hero__stats {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 420px) {
  .movie-toolbar__heading {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
