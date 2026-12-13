export const meetingRoomItems = [
  { id: 'room-101', title: '대회의실 A', category: '본관', detail: '12층 · 최대 16명' },
  { id: 'room-102', title: '프로젝트룸 1', category: '본관', detail: '10층 · 최대 8명' },
  { id: 'room-103', title: '소회의실 B', category: '별관', detail: '3층 · 최대 6명' },
  { id: 'room-104', title: '온라인 회의실', category: '공용', detail: '원격 회의 전용' },
  { id: 'room-105', title: '교육장', category: '별관', detail: '2층 · 최대 24명' },
]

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
