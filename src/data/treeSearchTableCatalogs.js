// 화면에서 사용하는 예시 데이터입니다. 각 항목의 categoryId는 아래 트리 노드 id와 연결됩니다.
// 트리 id를 바꿀 때는 해당 분류 항목의 categoryId도 함께 바꿔야 분류 필터가 유지됩니다.
export const libraryCatalog = {
  label: '공통 자료',
  rootId: 'library-all',
  treeItems: [
    {
      id: 'library-all',
      title: '전체 자료',
      children: [
        { id: 'library-guide', title: '안내 문서' },
        { id: 'library-template', title: '업무 서식' },
        { id: 'library-policy', title: '정책 자료' },
      ],
    },
  ],
  items: [
    {
      id: 'library-101',
      title: '웹 접근성 점검 가이드',
      categoryId: 'library-guide',
      category: '안내 문서',
      summary: '키보드 탐색과 대체 텍스트 점검 안내',
      updatedAt: '2026-12-01',
    },
    {
      id: 'library-102',
      title: '폼 입력 작성 안내',
      categoryId: 'library-guide',
      category: '안내 문서',
      summary: '필수 입력과 오류 메시지 작성 기준',
      updatedAt: '2026-11-28',
    },
    {
      id: 'library-201',
      title: '주간 업무 보고 서식',
      categoryId: 'library-template',
      category: '업무 서식',
      summary: '주간 업무와 다음 주 계획을 정리하는 서식',
      updatedAt: '2026-11-26',
    },
    {
      id: 'library-202',
      title: '회의 기록 템플릿',
      categoryId: 'library-template',
      category: '업무 서식',
      summary: '결정 사항과 후속 작업을 기록하는 템플릿',
      updatedAt: '2026-11-21',
    },
    {
      id: 'library-301',
      title: '개인정보 처리 지침',
      categoryId: 'library-policy',
      category: '정책 자료',
      summary: '개인정보를 안전하게 다루기 위한 기본 지침',
      updatedAt: '2026-11-18',
    },
  ],
}

export const requestsCatalog = {
  label: '운영 요청',
  rootId: 'requests-all',
  treeItems: [
    {
      id: 'requests-all',
      title: '전체 요청',
      children: [
        { id: 'requests-planning', title: '기획' },
        { id: 'requests-design', title: '디자인' },
        { id: 'requests-development', title: '개발' },
      ],
    },
  ],
  items: [
    {
      id: 'request-101',
      title: '통합 검색 결과 개선',
      categoryId: 'requests-planning',
      category: '기획',
      summary: '검색 결과를 유형별로 빠르게 찾도록 개선',
      updatedAt: '2026-12-04',
    },
    {
      id: 'request-102',
      title: '목록 선택 상태 표시',
      categoryId: 'requests-planning',
      category: '기획',
      summary: '선택된 행을 구분할 수 있도록 상태 표시 추가',
      updatedAt: '2026-12-02',
    },
    {
      id: 'request-201',
      title: '모바일 메뉴 트리 간격 조정',
      categoryId: 'requests-design',
      category: '디자인',
      summary: '작은 화면에서 트리 항목 간격과 들여쓰기 개선',
      updatedAt: '2026-11-29',
    },
    {
      id: 'request-202',
      title: '검색 결과 팝업 시안',
      categoryId: 'requests-design',
      category: '디자인',
      summary: '입력 필드 아래 검색 결과 레이어 구성',
      updatedAt: '2026-11-25',
    },
    {
      id: 'request-301',
      title: '선택 항목 일괄 삭제',
      categoryId: 'requests-development',
      category: '개발',
      summary: '테이블에서 선택한 항목을 한 번에 삭제',
      updatedAt: '2026-11-20',
    },
  ],
}
