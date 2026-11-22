import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const BOARD_CATEGORIES = ['공지', '자유', '질문', '자료']

// API 연결 전 목록·상세·CRUD 화면을 테스트하기 위한 목업 게시글 데이터.
const initialPosts = [
  {
    id: 8,
    title: '게시판 이용 안내',
    author: '관리자',
    category: '공지',
    content: '서로 존중하는 커뮤니티를 함께 만들어 주세요. 개인정보와 저작권을 지켜 주세요.',
    createdAt: '2026-11-21',
    views: 42,
  },
  {
    id: 7,
    title: '이번 주에 읽은 좋은 글을 공유합니다',
    author: '민지',
    category: '자유',
    content: '최근 읽은 글에서 인상 깊었던 내용을 나눠 주세요. 함께 읽고 싶은 자료도 환영합니다.',
    createdAt: '2026-11-20',
    views: 28,
  },
  {
    id: 6,
    title: 'Vue 컴포넌트 설계 질문이 있어요',
    author: '지훈',
    category: '질문',
    content: '공통 UI 컴포넌트와 페이지 전용 컴포넌트를 구분할 때 어떤 기준을 사용하시나요?',
    createdAt: '2026-11-19',
    views: 19,
  },
  {
    id: 5,
    title: '처음 오신 분들을 위한 시작 자료',
    author: '서연',
    category: '자료',
    content: '프로젝트를 시작할 때 참고하기 좋은 문서와 학습 순서를 정리했습니다.',
    createdAt: '2026-11-17',
    views: 36,
  },
  {
    id: 4,
    title: '오늘의 작업 기록',
    author: '도윤',
    category: '자유',
    content: '작은 기능을 하나씩 완성해 가는 과정을 기록합니다. 꾸준히 공유해 보려고 해요.',
    createdAt: '2026-11-15',
    views: 14,
  },
  {
    id: 3,
    title: '질문을 올릴 때 확인해 주세요',
    author: '관리자',
    category: '공지',
    content: '문제 상황과 시도한 방법을 함께 적어 주시면 더 정확한 답변을 받을 수 있습니다.',
    createdAt: '2026-11-13',
    views: 51,
  },
  {
    id: 2,
    title: '유용한 아이콘 자료 모음',
    author: '하늘',
    category: '자료',
    content: '프로젝트에서 사용할 수 있는 아이콘과 디자인 참고 자료를 모았습니다.',
    createdAt: '2026-11-11',
    views: 23,
  },
  {
    id: 1,
    title: '반갑습니다!',
    author: '관리자',
    category: '자유',
    content: '이 게시판의 첫 글입니다. 간단한 자기소개와 함께 인사를 나눠 주세요.',
    createdAt: '2026-11-08',
    views: 67,
  },
]

function getLocalDate() {
  const now = new Date()
  // ISO 변환 전에 현지 시간대 오프셋을 적용해 UTC 기준 날짜 밀림을 막는다.
  const localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
  return localTime.toISOString().slice(0, 10)
}

export const useBoardStore = defineStore('board', () => {
  const posts = ref(initialPosts.map((post) => ({ ...post })))
  const totalCount = computed(() => posts.value.length)
  const categoryCount = computed(() => new Set(posts.value.map((post) => post.category)).size)

  // 목업 저장소에 새 글을 추가하고 목록 상단에 노출한다.
  function createPost(fields) {
    const nextId = Math.max(0, ...posts.value.map((post) => post.id)) + 1
    const post = {
      id: nextId,
      ...fields,
      createdAt: getLocalDate(),
      views: 0,
    }

    posts.value.unshift(post)
    return post
  }

  // ID가 존재하는 글만 수정하며, 삭제된 글 등 잘못된 요청은 오류로 알린다.
  function updatePost(id, fields) {
    const post = posts.value.find((item) => item.id === id)
    if (!post) throw new Error('수정할 게시글을 찾을 수 없습니다.')

    Object.assign(post, fields)
    return post
  }

  // 확인을 거친 게시글을 목업 목록에서 제거한다.
  function deletePost(id) {
    const postIndex = posts.value.findIndex((item) => item.id === id)
    if (postIndex < 0) throw new Error('삭제할 게시글을 찾을 수 없습니다.')

    return posts.value.splice(postIndex, 1)[0]
  }

  // 상세 화면을 열 때 조회 수를 반영한다.
  function recordView(id) {
    const post = posts.value.find((item) => item.id === id)
    if (!post) throw new Error('게시글을 찾을 수 없습니다.')

    post.views++
  }

  return {
    posts,
    totalCount,
    categoryCount,
    createPost,
    updatePost,
    deletePost,
    recordView,
  }
})
