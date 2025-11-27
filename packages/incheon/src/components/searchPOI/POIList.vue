<script setup lang="ts">
import { IPoi } from 'dabeeomaps/dist/src/model/map/IPoi'
import POICard from './POICard.vue'

const props = defineProps<{
  poiList: IPoi[]
}>()

const emit = defineEmits<{
  'start-poi': [value: IPoi]
  'arrive-poi': [value: IPoi]
}>()

const handleStartPoi = (poi: IPoi) => {
  console.log('start')
  emit('start-poi', poi)
}
const handleEndPoi = (poi: IPoi) => {
  console.log('end')
  emit('arrive-poi', poi)
}
</script>
<template>
  <POICard
    v-for="poi in props.poiList"
    key="poi"
    :poi-data="poi"
    @arrive-poi="handleEndPoi"
    @start-poi="handleStartPoi"
  ></POICard>
</template>
<style scoped></style>
