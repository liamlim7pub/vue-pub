<script setup>
import MeetingCollectionTabContent from './MeetingCollectionTabContent.vue'
import { initialMeetingRoomCollections, meetingRoomItems } from '../../data/meetingRoomMockData.js'

defineProps({
  active: {
    type: Boolean,
    required: true,
  },
})

const tableHeaders = [
  { title: '회의실명', key: 'title' },
  { title: '건물', key: 'category' },
  { title: '위치 및 수용 인원', key: 'detail' },
]
</script>

<template>
  <MeetingCollectionTabContent
    :active="active"
    collection-icon="mdi-video-outline"
    collection-label="영상회의실"
    count-suffix="개 항목"
    create-placeholder="새 목록 이름"
    item-label="영상회의실"
    :items="meetingRoomItems"
    :initial-collections="initialMeetingRoomCollections"
    :table-headers="tableHeaders"
    table-label="영상회의실 목록"
    search-label="영상회의실 검색"
    search-mode="dialog"
    search-placeholder="영상회의실 검색"
  />
</template>
