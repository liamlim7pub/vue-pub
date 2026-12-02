// v-if 목록 표시 예제를 위한 독립적인 게시판 목업 데이터.
// 기존 Pinia 게시판 데이터와 분리되어 있어 CRUD 예제의 상태에 영향을 주지 않는다.
export const alwaysVisibleBoardPosts = [
  {
    id: 'basic-1',
    title: 'Vue 컴포넌트를 작게 나누는 기준',
    category: '개발',
    author: '김민지',
    createdAt: '2026-11-28',
    views: 128,
  },
  {
    id: 'basic-2',
    title: '접근성 점검을 시작할 때 확인할 항목',
    category: '가이드',
    author: '이도윤',
    createdAt: '2026-11-27',
    views: 96,
  },
  {
    id: 'basic-3',
    title: '검색 조건을 computed로 관리하는 방법',
    category: '개발',
    author: '박서연',
    createdAt: '2026-11-26',
    views: 74,
  },
  {
    id: 'basic-4',
    title: '이번 주 프론트엔드 학습 모임 안내',
    category: '모임',
    author: '정하늘',
    createdAt: '2026-11-25',
    views: 53,
  },
  {
    id: 'basic-5',
    title: '테이블에서 긴 제목을 읽기 쉽게 표시하기',
    category: '질문',
    author: '최지훈',
    createdAt: '2026-11-24',
    views: 41,
  },
]

// 두 번째 목록은 별도의 목업 배열로 관리하고, 화면에서는 버튼으로 표시 여부를 전환한다.
export const optionalBoardPosts = [
  {
    id: 'extra-1',
    title: '새로운 학습 자료가 등록되었습니다',
    category: '자료',
    author: '운영팀',
    createdAt: '2026-11-23',
    views: 82,
  },
  {
    id: 'extra-2',
    title: '컴포넌트 설계 질문과 답변 모음',
    category: '질문',
    author: '커뮤니티',
    createdAt: '2026-11-22',
    views: 67,
  },
  {
    id: 'extra-3',
    title: '다음 달 스터디 주제를 함께 정해요',
    category: '모임',
    author: '김민지',
    createdAt: '2026-11-21',
    views: 38,
  },
]
