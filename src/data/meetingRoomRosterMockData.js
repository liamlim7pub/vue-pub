// 영상회의실 선택 팝업에서 사용할 시연용 목업 데이터입니다.
export const meetingRoomItems = [
  { id: 'room-101', title: '대회의실 A', category: '본관', detail: '12층 · 최대 16명' },
  { id: 'room-102', title: '프로젝트룸 1', category: '본관', detail: '10층 · 최대 8명' },
  { id: 'room-103', title: '소회의실 B', category: '별관', detail: '3층 · 최대 6명' },
  { id: 'room-104', title: '온라인 회의실', category: '공용', detail: '원격 회의 전용' },
  { id: 'room-105', title: '교육장', category: '별관', detail: '2층 · 최대 24명' },
]

// 페이지를 열 때 왼쪽 목록과 각 목록의 초기 회의실을 구성합니다.
export const initialMeetingRoomCollections = [
  {
    id: 'room-list-main',
    name: '주간 기획 회의',
    items: [meetingRoomItems[0], meetingRoomItems[1]],
  },
  {
    id: 'room-list-training',
    name: '교육 일정',
    items: [meetingRoomItems[4]],
  },
]

// 참석자 자동완성 검색에서 사용할 시연용 목업 데이터입니다.
export const attendeeItems = [
  { id: 'person-101', title: '김민준', category: '기획팀', detail: 'minjun.kim@example.com' },
  { id: 'person-102', title: '이서연', category: '디자인팀', detail: 'seoyeon.lee@example.com' },
  { id: 'person-103', title: '박지호', category: '개발팀', detail: 'jiho.park@example.com' },
  { id: 'person-104', title: '최하은', category: '운영팀', detail: 'haeun.choi@example.com' },
  { id: 'person-105', title: '정도윤', category: '기획팀', detail: 'doyun.jung@example.com' },
]

// 페이지를 열 때 왼쪽 주소록 목록과 초기 참석자를 구성합니다.
export const initialAddressBookCollections = [
  {
    id: 'address-book-project',
    name: '프로젝트 구성원',
    items: [attendeeItems[0], attendeeItems[2]],
  },
  {
    id: 'address-book-operations',
    name: '운영 연락처',
    items: [attendeeItems[1], attendeeItems[3]],
  },
]
