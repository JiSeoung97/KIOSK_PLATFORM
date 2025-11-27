<script setup lang="ts">
import { useDabeeoStore } from '@/stores/daBeeoMap'
import { computed } from 'vue'
const props = defineProps<{
  point: 'start' | 'arrive'
}>()

const dabeeoStore = useDabeeoStore()

const poiTitle = computed(() => {
  if (props.point === 'start') {
    return dabeeoStore.startPOI?.title
  } else {
    return dabeeoStore.endPOI?.title
  }
})

const pointImg = () => {
  if (props.point === 'arrive') {
    return '/src/assets/images/arrive.svg'
  } else {
    return '/src/assets/images/start.svg'
  }
}
</script>
<template>
  <div class="point-card-box">
    <div class="marker-box">
      <!-- 추후 출발, 도착이미지 바뀌면 수정-->
      <img :src="pointImg()" class="marker-img" />
    </div>
    <div class="poi-info">
      <div class="poi-title">{{ poiTitle }}</div>
      <div class="poi-subTitle">인천공항 제1터미널</div>
    </div>
  </div>
</template>
<style scoped>
.point-card-box {
  display: flex;
  width: 100%;
  height: 92px;
  border-bottom: 1px solid var(--gray-250);
  align-items: center;
}
.marker-img {
  display: flex;
  height: 40px;
  width: 40px;
  margin-left: 30px;
}
.poi-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--gray-800);
  margin-left: 30px;
}
.poi-subTitle {
  font-size: 16px;
  font-weight: 500;
  color: var(--gray-600);
  margin-left: 30px;
  margin-top: 5px;
}
</style>
