<script setup lang="ts">
import { useDabeeoStore } from '@/stores/daBeeoMap'
import { onMounted, computed } from 'vue'
import { useLanguageStore } from '@/stores/language'
import PointCard from './PointCard.vue'
import RouteCard from './RouteCard.vue'

const dabeeoStore = useDabeeoStore()
const languageStore = useLanguageStore()

const handlePlay = () => {
  if (dabeeoStore.currentRoute) {
    dabeeoStore.startAnimation()
  }
}
const totalMinute = computed(() => {
  if (dabeeoStore.currentRoute) {
    return dabeeoStore.routeInfo?.estimatedMinutes + languageStore.languageDatas.minute
  } else {
    return '-'
  }
})
onMounted(async () => {
  if (dabeeoStore.canFindRoute) {
    console.log('루트찾기')
    await dabeeoStore.findRoute()
  }
  console.log('최근 경로', dabeeoStore.currentRoute)
})
</script>
<template>
  <div class="result-route">
    <div class="minute-box">
      <span class="best-route">최적</span>
      <span class="best-time"
        >{{ totalMinute
        }}<span class="best-distance">{{
          !dabeeoStore.currentRoute ? '-' : dabeeoStore.routeInfo?.totalDistance + 'm'
        }}</span></span
      >
    </div>

    <div class="play-btn" @click="handlePlay">Play ▶</div>
  </div>
  <div class="route-scroll-container">
    <PointCard :point="'start'"></PointCard>
    <RouteCard
      v-for="(navi, index) in dabeeoStore.routeInfo?.locations"
      :key="index"
      :route="navi"
    ></RouteCard>
    <PointCard :point="'arrive'"></PointCard>
  </div>
</template>
<style scoped>
.result-route {
  display: flex;
  justify-content: space-between;
  margin-left: 10px;
  margin-right: 10px;
  border-bottom: 1px solid var(--gray-250);
}
.play-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  margin-top: 10px;
  margin-right: 40px;
  margin-bottom: 10px;
  width: 100px;
  height: 40px;
  font-size: 16px;
  font-weight: 400;
  border-radius: 20px;
  border: 1px solid var(--gray-250);
  color: var(--gray-375);
}
.minute-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-left: 10px;
}
.best-route {
  width: 31px;
  height: 14px;
  font-size: 14px;
  font-weight: 500;
  color: var(--gray-600);
  margin-left: 5px;
  margin-right: auto;
  margin-bottom: 5px;
}
.best-time {
  display: flex;
  width: 86px;
  height: 24px;
  font-size: 24px;
  font-weight: 700;
  color: var(--primary-lighter);
}
.best-distance {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: auto;
  font-size: 16px;
  font-weight: 500;
  color: var(--gray-800);
  margin-left: 11px;
}
.route-scroll-container {
  overflow-y: auto;
  overflow-x: hidden;
  max-height: calc(100% - 140px); /* BottomSheet 높이에 맞게 조정 */
  width: 100%;
}
</style>
