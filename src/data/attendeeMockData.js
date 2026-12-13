export const attendeeItems = [
  { id: 'person-101', title: '김민준', category: '기획팀', detail: 'minjun.kim@example.com' },
  { id: 'person-102', title: '이서연', category: '디자인팀', detail: 'seoyeon.lee@example.com' },
  { id: 'person-103', title: '박지호', category: '개발팀', detail: 'jiho.park@example.com' },
  { id: 'person-104', title: '최하은', category: '운영팀', detail: 'haeun.choi@example.com' },
  { id: 'person-105', title: '정도윤', category: '기획팀', detail: 'doyun.jung@example.com' },
]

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
