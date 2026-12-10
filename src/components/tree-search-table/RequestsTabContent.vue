<script setup>
import TreeSearchTableContent from './TreeSearchTableContent.vue'
import { requestsCatalog } from '../../data/treeSearchTableCatalogs.js'

defineProps({
  active: {
    type: Boolean,
    required: true,
  },
})
</script>

<template>
  <TreeSearchTableContent :active="active" :catalog="requestsCatalog" />
</template>
