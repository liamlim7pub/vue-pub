<template lang="">
  <div class="test-search">
    <input 
      type="text"
      placeholder="검색어를 입력하세요"
      @change="
      $emit('search-movie', $event.target.value);
        searchQuery = $event.target.value; 
        $event.target.value = '';
      "
    />
    <button>검색</button>
    <p>검색어: {{ searchQuery }}</p>
  </div>
</template>
<script>
  export default {
    name: 'TestSearch',
    props: {
      movieData: {
        type: Array,
        required: true,
      },
    },
    emits: ['search-movie'],
    data() {
      return {
        searchQuery: '',
      }
    },
    watch: {
      searchQuery(newQuery) {
        // 검색어가 변경될 때마다 호출되는 로직을 여기에 작성할 수 있습니다.

        const findName = this.movieData.filter(movie => {
          return movie.title.includes(newQuery)
        })
        console.log(findName)

        // const filteredMovies = this.movieData.filter((movie) => {
        //   return movie.title.includes(newQuery)
        // })
        // if (newQuery !== '액션') {
        //   alert('해당하는 영화가 없습니다')
        // }
      },
    },
  }
</script>
<style>
  .test-search {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    input {
      padding: 0.5rem;
      font-size: 1rem;
    }
    button {
      padding: 0.5rem 1rem;
      font-size: 1rem;
      cursor: pointer;
    }
  }
  
</style>