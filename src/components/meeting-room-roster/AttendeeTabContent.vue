<script setup>
import MeetingCollectionTabContent from './MeetingCollectionTabContent.vue'
import { attendeeItems, initialAddressBookCollections } from '../../data/attendeeMockData.js'

defineProps({
  active: {
    type: Boolean,
    required: true,
  },
})

const tableHeaders = [
  { title: '이름', key: 'title' },
  { title: '부서', key: 'category' },
  { title: '이메일', key: 'detail' },
]
</script>

<template>
  <MeetingCollectionTabContent
    :active="active"
    collection-icon="mdi-account-multiple-outline"
    collection-label="주소록"
    count-suffix="명"
    create-placeholder="새 주소록 이름"
    item-label="참석자"
    :items="attendeeItems"
    :initial-collections="initialAddressBookCollections"
    :table-headers="tableHeaders"
    table-label="참석자 목록"
    search-label="참석자 검색"
    search-mode="autocomplete"
    search-placeholder="이름, 부서, 이메일 검색"
  />
</template>
