<script setup>
import MapView from './MapView.vue'
import BottomSheet from '@/components/bottomSheet/BottomSheet.vue'
import { ref } from 'vue'

let center = ref({ lat: 37.4484, lng: 126.451593 })
let zoom = ref(17)

const handleMapReady = (map) => {
  console.log('map-ready 받았음!', map)
}
</script>

<template>
  <div class="congestion-view">
    <!-- 인천공항 혼잡도 화면 (마이그레이션 예정) -->
    <MapView :center="center" :zoom="zoom" @map-ready="handleMapReady"></MapView>
  </div>
  <BottomSheet> </BottomSheet>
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
.mapMoveTest {
  width: 30px;
  height: 30px;
  background-color: var(--congestion-low);
}
</style>
