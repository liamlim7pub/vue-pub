<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useBoardStore } from '../stores/board'
import EmptyState from '../components/EmptyState.vue'
import MetricCard from '../components/MetricCard.vue'
import PageIntro from '../components/PageIntro.vue'

const board = useBoardStore()
const router = useRouter()

// 게시판 목업 상태를 사용해 지표가 실제 CRUD 작업에 맞춰 함께 갱신되게 한다.
const metrics = computed(() => [
  {
    label: '전체 게시글',
    value: board.totalCount,
    helper: '현재 등록된 게시글',
    icon: 'mdi-text-box-multiple-outline',
    tone: 'primary',
  },
  {
    label: '게시판 분류',
    value: board.categoryCount,
    helper: '사용 중인 카테고리',
    icon: 'mdi-shape-outline',
    tone: 'secondary',
  },
  {
    label: '최근 게시글',
    value: board.posts[0]?.createdAt ?? '-',
    helper: '가장 최근에 등록된 날짜',
    icon: 'mdi-clock-outline',
    tone: 'success',
  },
])

// 스토어가 최신 글을 앞에 두므로 첫 세 건을 홈의 최근 소식으로 재사용한다.
const recentPosts = computed(() => board.posts.slice(0, 3))

function openBoard() {
  router.push({ name: 'board' })
}
</script>

<template>
  <v-container class="home-page py-8 py-md-12">
    <!-- 첫 화면에서 서비스 목적을 안내하고 게시판으로 바로 이동하게 한다. -->
    <PageIntro
      description="공지와 이야기를 나누고, 필요한 정보를 함께 쌓아 가는 공간입니다."
      eyebrow="VUE PUB COMMUNITY"
      title="반가워요, 함께 시작해요"
    >
      <template #actions>
        <v-btn color="primary" prepend-icon="mdi-forum-outline" rounded="lg" to="/board">
          게시판 둘러보기
        </v-btn>
      </template>
    </PageIntro>

    <!-- 동일한 통계 카드를 공통 컴포넌트에 데이터만 바꿔 반복 렌더링한다. -->
    <v-row class="mb-6">
      <v-col v-for="metric in metrics" :key="metric.label" cols="12" sm="4">
        <MetricCard v-bind="metric" />
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="7">
        <v-card class="h-100" rounded="lg">
          <v-card-item>
            <v-card-title>최근 게시글</v-card-title>
            <v-card-subtitle>커뮤니티의 새로운 소식을 확인해 보세요.</v-card-subtitle>
            <template #append>
              <v-btn
                aria-label="게시글 전체 보기"
                icon="mdi-arrow-right"
                to="/board"
                variant="text"
              />
            </template>
          </v-card-item>
          <v-divider />

          <!-- 게시글이 없을 때도 화면이 비어 보이지 않도록 공통 빈 상태를 사용한다. -->
          <EmptyState
            v-if="recentPosts.length === 0"
            description="첫 게시글을 작성하면 이곳에 표시됩니다."
            title="아직 게시글이 없습니다"
          >
            <v-btn color="primary" to="/board">게시판으로 이동</v-btn>
          </EmptyState>
          <v-list v-else lines="two">
            <v-list-item
              v-for="post in recentPosts"
              :key="post.id"
              :value="post.id"
              :subtitle="`${post.category} · ${post.author} · ${post.createdAt}`"
              :title="post.title"
              link
              @click="openBoard"
            >
              <template #append>
                <v-icon icon="mdi-chevron-right" />
              </template>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>

      <v-col cols="12" md="5">
        <v-card class="h-100" rounded="lg">
          <v-card-item>
            <v-card-title>게시판에서 할 수 있어요</v-card-title>
            <v-card-subtitle>필요한 기능을 한곳에서 이용해 보세요.</v-card-subtitle>
          </v-card-item>
          <v-card-text class="pt-1">
            <div class="d-flex align-start ga-3 mb-5">
              <v-icon color="primary" icon="mdi-magnify" />
              <div>
                <p class="text-body-1 font-weight-medium">검색과 분류</p>
                <p class="text-body-2 text-medium-emphasis">
                  제목, 내용, 작성자와 카테고리로 찾아볼 수 있습니다.
                </p>
              </div>
            </div>
            <div class="d-flex align-start ga-3 mb-5">
              <v-icon color="primary" icon="mdi-file-document-edit-outline" />
              <div>
                <p class="text-body-1 font-weight-medium">게시글 관리</p>
                <p class="text-body-2 text-medium-emphasis">
                  게시글을 읽고, 작성하고, 수정하거나 삭제할 수 있습니다.
                </p>
              </div>
            </div>
            <v-alert
              density="comfortable"
              icon="mdi-information-outline"
              type="info"
              variant="tonal"
            >
              현재 데이터는 API 연결 전 목업이며 새로고침하면 초기화됩니다.
            </v-alert>
          </v-card-text>
          <v-card-actions class="px-5 pb-5">
            <v-btn color="primary" to="/board" variant="tonal">게시판 열기</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.home-page {
  max-width: 1120px;
}
</style>
