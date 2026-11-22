<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  helper: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
  },
  tone: {
    type: String,
    default: 'primary',
  },
})
</script>

<template>
  <!-- 대시보드에서 같은 모양의 통계 카드를 데이터만 바꿔 반복 사용 -->
  <v-card class="metric-card h-100" rounded="lg" variant="tonal" :color="tone">
    <v-card-text class="d-flex align-start justify-space-between ga-4 pa-5">
      <div>
        <p class="text-body-2 text-medium-emphasis mb-2">{{ label }}</p>
        <p class="text-h4 font-weight-bold mb-1">{{ value }}</p>
        <p class="text-caption text-medium-emphasis">{{ helper }}</p>
      </div>
      <v-avatar :color="tone" rounded="lg" size="44" variant="tonal">
        <v-icon :icon="icon" />
      </v-avatar>
    </v-card-text>
  </v-card>
</template>
