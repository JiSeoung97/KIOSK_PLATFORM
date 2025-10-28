<script setup lang="ts">
import MapView from './MapView.vue'
import BottomSheet from '@/components/bottomSheet/BottomSheet.vue'
import AdModal from '@/components/modals/AdModal.vue'
import GateModal from '@/components/modals/GateModal.vue'
import TrainCenterModal from '@/components/modals/TrainCenterModal.vue'
import { watch, onMounted } from 'vue'
import { useMarkerData } from '@/composables/useMarkerData'
import { useUiStore } from '@/stores/ui'
import { useMapStore } from '@/stores/map'
import { useRoute } from 'vue-router'

// 상태관리
const uiStore = useUiStore()
const mapStore = useMapStore()

// route
const route = useRoute()
// markerData
const inputMarkerData = () => {
  let markers = useMarkerData.init()
  mapStore.markerDatas = markers
  console.log(mapStore.markerDatas)
}

const handleMapReady = async (map: naver.maps.Map) => {
  console.log('map 로딩완료!', map)
  mapStore.setMapInstance(map)
  inputMarkerData()
}

const handleMarkerClick = (marker: naver.maps.Marker) => {
  console.log('마커 클릭', marker)
  mapStore.setSelectedMarker(marker)
  //to do infowindow open로직 추가될 예정
}

const handleMapClick = (position: { lat: number; lng: number }) => {
  console.log('mapClick ', position)
  // to do windowinfo 및 eastWest 선택해제 로직 추가 예정
  mapStore.closeAllInfoWindows()
}

const handleGateSubmit = (boardingNum: number) => {
  mapStore.setBoardingGatenum(boardingNum)
}

// 줌 변경 이벤트
const handleZoomChanged = (zoomLv: number) => {
  mapStore.zoom = zoomLv
}

watch(
  () => mapStore.boardingGateNum,
  (newNum) => {
    if (!newNum) return
    useMarkerData.updateBoardingMarker(newNum)
    mapStore.markerDatas = useMarkerData.markers.value
  }
)

onMounted(() => {
  let kioskNum = Number(route.params.kioskNum) || 1
  uiStore.openTrainCenterModal(kioskNum)
})
</script>

<template>
  <div class="congestion-view">
    <!-- 인천공항 혼잡도 화면 (마이그레이션 예정) -->
    <MapView
      :center="mapStore.center"
      :zoom="mapStore.zoom"
      :markers="mapStore.markerDatas"
      @map-ready="handleMapReady"
      @marker-click="handleMarkerClick"
      @map-click="handleMapClick"
      @zoom-changed="handleZoomChanged"
    ></MapView>
  </div>
  <BottomSheet> </BottomSheet>

  <!-- Modal -->
  <GateModal
    v-if="uiStore.isGateModalOpen"
    @close="uiStore.closeGateModal"
    @submit="handleGateSubmit"
  />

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
