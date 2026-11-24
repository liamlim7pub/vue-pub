<template>
  <v-form class="test-search" @submit.prevent="searchMovies">
    <v-text-field
      v-model="searchQuery"
      class="test-search__input"
      clearable
      density="comfortable"
      hide-details
      label="영화 제목 검색"
      placeholder="예: 영화제목 1"
      prepend-inner-icon="mdi-magnify"
      variant="outlined"
      @click:clear="resetSearch"
    />
    <v-btn color="primary" prepend-icon="mdi-magnify" rounded="lg" type="submit"> 검색 </v-btn>
    <span class="test-search__count text-caption text-medium-emphasis">
      검색 대상 {{ movieData.length }}편
    </span>
  </v-form>
</template>

<script>
export default {
  name: 'TestSearch',
  // 검색 목록은 부모가 관리하고, 이 컴포넌트는 입력값만 관리한다.
  props: {
    movieData: {
      type: Array,
      required: true,
    },
  },
  emits: ['search-movie'],
  // 입력 상태를 컴포넌트 내부에 두어 검색어 입력과 제출을 분리한다.
  data() {
    return {
      searchQuery: '',
    }
  },
  methods: {
    searchMovies() {
      // form submit은 검색 버튼과 Enter 키 모두에서 호출되며 정리된 검색어를 부모에 전달한다.
      this.$emit('search-movie', this.searchQuery.trim())
    },
    resetSearch() {
      this.searchQuery = ''
      // 빈 검색어를 보내 부모가 전체 목록을 다시 표시하도록 한다.
      this.$emit('search-movie', '')
    },
  },
}
</script>

<style scoped>
.test-search {
  display: flex;
  align-items: center;
  gap: 12px;
}

.test-search__input {
  flex: 1;
  min-width: 180px;
}

.test-search__count {
  flex: 0 0 auto;
  white-space: nowrap;
}

@media (max-width: 600px) {
  .test-search {
    align-items: stretch;
    flex-wrap: wrap;
  }

  .test-search__input {
    flex-basis: 100%;
  }

  .test-search__count {
    align-self: center;
    margin-left: auto;
  }
}
</style>
