<script setup lang="ts">
import MapView from './MapView.vue'
import BottomSheet from '@/components/bottomSheet/BottomSheet.vue'
import AdModal from '@/components/modals/AdModal.vue'
// import GateModal from '@/components/modals/GateModal.vue'
import TrainCenterModal from '@/components/modals/TrainCenterModal.vue'
import { onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import { useMapStore } from '@/stores/map.ts'
import { useRoute } from 'vue-router'

// 상태관리
const uiStore = useUiStore()
const mapStore = useMapStore()

// route
const route = useRoute()

const handleMapClick = (position: { lat: number; lng: number }) => {
  console.log('mapClick ', position)
}

// const handleGateSubmit = (boardingNum: number) => {
//   mapStore.setBoardingGatenum(boardingNum)
// }

onMounted(() => {
  let kioskNum = Number(route.params.kioskNum) || 1
  uiStore.openTrainCenterModal(kioskNum)
})
</script>

<template>
  <div class="congestion-view">
    <!-- 인천공항 혼잡도 화면 (마이그레이션 예정) -->
    <MapView :center="mapStore.center" :zoom="mapStore.zoom" @map-click="handleMapClick"></MapView>
  </div>
  <BottomSheet> </BottomSheet>

  <!-- Modal -->
  <!-- 추후 NaverMap으로 복귀하면 탑승게이트 확인을 위해 필요함 -->
  <!-- <GateModal
    v-if="uiStore.isGateModalOpen"
    @close="uiStore.closeGateModal"
    @submit="handleGateSubmit"
  /> -->

  <AdModal
    v-if="uiStore.isAdModalOpen"
    @close="uiStore.closeAdModal"
    :name="uiStore.adName ?? '식당가'"
  />

  <TrainCenterModal
    v-if="uiStore.isTrainCenterModalOpen"
    @close="uiStore.closeTrainCenterModal"
    :kiosk="uiStore.trainCenterKioskNum ?? 1"
  />
</template>

<style scoped>
.congestion-view {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 430px;
  height: 100vh;
  min-height: 100vh;
  background-color: transparent;
  overflow: hidden;
  z-index: 10;
}
</style>
