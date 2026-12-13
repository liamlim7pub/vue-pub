<script setup>
import { ref } from 'vue'
import PageIntro from '../components/PageIntro.vue'
import AttendeeTabContent from '../components/meeting-room-roster/AttendeeTabContent.vue'
import MeetingRoomTabContent from '../components/meeting-room-roster/MeetingRoomTabContent.vue'

defineOptions({ name: 'PageMeetingRoomRosterView' })

const activeTab = ref('rooms')
</script>

<template>
  <v-container class="meeting-page py-8 py-md-12">
    <PageIntro
      description="목록을 만들고 회의실이나 참석자를 담아 관리하는 화면입니다. 모든 동작은 예시를 위한 브라우저 내부 상태로 처리됩니다."
      eyebrow="MEETING · ROSTER"
      title="영상회의실과 참석자 목록 관리"
    />

    <v-tabs
      v-model="activeTab"
      aria-label="목록 유형 선택"
      class="content-tabs"
      color="primary"
      show-arrows
    >
      <v-tab id="meeting-tab-rooms" aria-controls="meeting-panel-rooms" value="rooms">
        영상회의실
      </v-tab>
      <v-tab id="meeting-tab-attendees" aria-controls="meeting-panel-attendees" value="attendees">
        참석자
      </v-tab>
    </v-tabs>

    <v-tabs-window v-model="activeTab">
      <v-tabs-window-item value="rooms">
        <section
          id="meeting-panel-rooms"
          aria-labelledby="meeting-tab-rooms"
          class="tab-panel"
          role="tabpanel"
          tabindex="0"
        >
          <MeetingRoomTabContent :active="activeTab === 'rooms'" />
        </section>
      </v-tabs-window-item>

      <v-tabs-window-item value="attendees">
        <section
          id="meeting-panel-attendees"
          aria-labelledby="meeting-tab-attendees"
          class="tab-panel"
          role="tabpanel"
          tabindex="0"
        >
          <AttendeeTabContent :active="activeTab === 'attendees'" />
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
