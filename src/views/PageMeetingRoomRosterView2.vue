<script setup>
import { ref } from 'vue'
import PageIntro from '../components/PageIntro.vue'
import AttendeeTabContentV2 from '../components/meeting-room-roster-v2/AttendeeTabContentV2.vue'
import MeetingRoomTabContentV2 from '../components/meeting-room-roster-v2/MeetingRoomTabContentV2.vue'

defineOptions({ name: 'PageMeetingRoomRosterView2' })

// 부모 페이지는 현재 탭만 관리하고, 각 탭의 화면·상태는 별도 컴포넌트에 맡깁니다.
const activeTab = ref('rooms')
</script>

<template>
  <v-container class="meeting-page py-8 py-md-12">
    <PageIntro
      description="회의실과 참석자 탭의 UI, 상태, 동작을 각각 독립된 컴포넌트에 구현한 예제입니다. 모든 동작은 브라우저 내부 상태로 처리됩니다."
      eyebrow="MEETING · ROSTER · COMPONENTS"
      title="영상회의실과 참석자 관리 2"
    />

    <!-- 두 탭은 각각 대응하는 탭 패널과 연결됩니다. -->
    <v-tabs
      v-model="activeTab"
      aria-label="목록 유형 선택"
      class="content-tabs"
      color="primary"
      show-arrows
    >
      <v-tab id="meeting-tab-rooms-2" aria-controls="meeting-panel-rooms-2" value="rooms">
        영상회의실
      </v-tab>
      <v-tab
        id="meeting-tab-attendees-2"
        aria-controls="meeting-panel-attendees-2"
        value="attendees"
      >
        참석자
      </v-tab>
    </v-tabs>

    <v-tabs-window v-model="activeTab">
      <v-tabs-window-item value="rooms">
        <!-- 영상회의실 화면과 동작은 회의실 전용 컴포넌트에서 처리합니다. -->
        <section
          id="meeting-panel-rooms-2"
          aria-labelledby="meeting-tab-rooms-2"
          class="tab-panel"
          role="tabpanel"
          tabindex="0"
        >
          <MeetingRoomTabContentV2 :active="activeTab === 'rooms'" />
        </section>
      </v-tabs-window-item>

      <v-tabs-window-item value="attendees">
        <!-- 참석자 화면과 동작은 참석자 전용 컴포넌트에서 처리합니다. -->
        <section
          id="meeting-panel-attendees-2"
          aria-labelledby="meeting-tab-attendees-2"
          class="tab-panel"
          role="tabpanel"
          tabindex="0"
        >
          <AttendeeTabContentV2 :active="activeTab === 'attendees'" />
        </section>
      </v-tabs-window-item>
    </v-tabs-window>
  </v-container>
</template>

<style scoped>
.meeting-page {
  max-width: 1280px;
}

.content-tabs {
  margin-bottom: 16px;
}
</style>
