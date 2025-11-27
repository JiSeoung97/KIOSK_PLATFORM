<script setup lang="ts">
import { IPoi } from 'dabeeomaps/dist/src/model/map/IPoi'
import { useDabeeoStore } from '@/stores/daBeeoMap'
const props = defineProps<{
  poiData: IPoi
}>()
const emit = defineEmits<{
  'start-poi': [value: IPoi]
  'arrive-poi': [value: IPoi]
}>()

const dabeeoMapStore = useDabeeoStore()

const handleStartPoi = () => {
  dabeeoMapStore.startPOI = props.poiData
  console.log('start')
  emit('start-poi', props.poiData)
  dabeeoMapStore.selectedBtn = 'direction'
}
const handleEndPoi = () => {
  dabeeoMapStore.endPOI = props.poiData
  console.log('end')
  emit('arrive-poi', props.poiData)
  dabeeoMapStore.selectedBtn = 'direction'
}
</script>
<template>
  <div class="card-wrapper">
    <img class="card-img" src="@/assets/images/POICard.svg" />
    <div class="card-contents">
      <span class="card-title">{{ props.poiData.title }}</span>
      <span class="card-location"> 인천공항 제1터미널</span>
      <span class="card-category"> 카테고리 명</span>
    </div>
    <div class="btn-box">
      <div class="card-btn" @click="handleStartPoi">Start</div>
      <div class="card-btn" @click="handleEndPoi">Arrive</div>
    </div>
  </div>
</template>
<style scoped>
.card-wrapper {
  display: flex;
  width: 100%;
  height: 126px;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  border-bottom: 1px solid var(--gray-250);
}
div > span {
  margin-top: 3px;
}
.card-img {
  height: 68px;
  width: 68px;
  margin-left: 21px;
}
.card-title {
  font-size: 20px;
  font-weight: 700;
}
.card-location {
  font-size: 16px;
  font-weight: 400;
}
.card-category {
  font-size: 16px;
  font-weight: 500;
}
.card-contents {
  display: flex;
  flex-direction: column;
  margin-left: 10px;
}
.btn-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  margin-right: 10px;
}
.card-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 66px;
  height: 36px;
  font-size: 16px;
  color: var(--font-gray);
  border: 1.5px solid var(--gray-650);
  border-radius: 18px;
}
.card-btn:nth-child(2) {
  margin-top: 10px;
}
</style>
