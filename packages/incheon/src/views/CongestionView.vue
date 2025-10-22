<script setup lang="ts">
import MapView from './MapView.vue'
import BottomSheet from '@/components/bottomSheet/BottomSheet.vue'
import AdModal from '@/components/modals/AdModal.vue'
import GateModal from '@/components/modals/GateModal.vue'
import TrainCenterModal from '@/components/modals/TrainCenterModal.vue'
import { ref, watch } from 'vue'
import { useMarkerData } from '@/composables/useMarkerData'
const center = ref({ lat: 37.4484, lng: 126.451593 })
const zoom = ref(17)
const mapInstance = ref<naver.maps.Map | null>(null)
const markers = ref<naver.maps.Marker | null>(null)
// const infoWindow = ref(null)

const markerData = ref<
  {
    position: { lat: number; lng: number }
    title: string
    icon: string
  }[]
>([])

// modal 상태
const showGateModal = ref(false)
const showAdModal = ref(false)
const showTrainModal = ref(false)

// boardingGate 번호
const boardingGateNum = ref()

// markerData
const inputMarkerData = () => {
  markerData.value = useMarkerData.init()
}
// boardingGate 번호 유효성검사

const checkBoardingGateNum = (boardingNum: number) => {
  return (
    (boardingNum > 50 && boardingNum < 101) ||
    boardingNum > 132 ||
    boardingNum == 4 ||
    boardingNum == 5 ||
    boardingNum == 13 ||
    boardingNum == 44 ||
    boardingNum == null
  )
}

const handleMapReady = async (map: naver.maps.Map) => {
  console.log('map 로딩완료!', map)
  mapInstance.value = map
  await inputMarkerData()
}

const handleMarkerClick = (marker: naver.maps.Marker) => {
  console.log('마커 클릭', marker)
  markers.value = marker
  //to do infowindow open로직 추가될 예정
}

const handleMapClick = (position: { lat: number; lng: number }) => {
  console.log('mapClick ', position)
  // to do windowinfo 및 eastWest 선택해제 로직 추가 예정
}

const handleGateSubmit = (boardingNum: number) => {
  let checkNum = checkBoardingGateNum(boardingNum)
  if (!checkNum) {
    boardingGateNum.value = boardingNum
  }
}
// 줌 변경 이벤트
const handleZoomChanged = (zoomLv: number) => {
  zoom.value = zoomLv
}

watch(
  () => boardingGateNum.value,
  (newNum: number) => {
    useMarkerData.updateBoardingMarker(newNum)
    markerData.value = useMarkerData.markers.value
  }
)
</script>

<template>
  <div class="congestion-view">
    <!-- 인천공항 혼잡도 화면 (마이그레이션 예정) -->
    <MapView
      :center="center"
      :zoom="zoom"
      :markers="markerData"
      @map-ready="handleMapReady"
      @marker-click="handleMarkerClick"
      @map-click="handleMapClick"
      @zoom-changed="handleZoomChanged"
    ></MapView>
  </div>
  <BottomSheet> </BottomSheet>

  <!-- Modal -->
  <GateModal v-if="showGateModal" @close="showGateModal = false" @submit="handleGateSubmit" />

  <AdModal v-if="showAdModal" @close="showAdModal = false" />

  <TrainCenterModal v-if="showTrainModal" @close="showTrainModal = false" />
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
