<script setup lang="ts">
import CongestionTable from './CongestionTable.vue'
import MenuTabs from './MenuTabs.vue'
import { computed } from 'vue'
import { useBottomSheet } from '@/composables/useBottomSheet'
import { useBottomSheetStore } from '@/stores/bottomSheet'
import { useDabeeoStore } from '@/stores/daBeeoMap'
import Navigate from './navigate.vue'

// BottomSheet 드래그 기능
const { isDragging, onTouchStart, onTouchMove, onTouchEnd, onMouseDown } = useBottomSheet()
const bottomSheetStore = useBottomSheetStore()
const dabeeoStore = useDabeeoStore()
// 스타일 계산
const containerStyle = computed(() => ({
  height: `${bottomSheetStore.sheetHeight}px`,
  transition: isDragging.value ? 'none' : 'height 0.3s ease',
}))

const handleLocation = async () => {
  console.log('location')
}
</script>
<template>
  <div class="bottomSheet-container" :style="containerStyle">
    <div class="location-box">
      <div class="location" @click="handleLocation">
        <img class="gps" src="@/assets/images/gps_black.svg" />
      </div>
    </div>
    <div
      class="handle"
      @touchstart="onTouchStart"
      @touchmove="onTouchMove"
      @touchend="onTouchEnd"
      @mousedown="onMouseDown"
    >
      <img class="handleImg" src="@/assets/images/handle.svg" />
    </div>
    <MenuTabs v-if="dabeeoStore.selectedBtn !== 'direction'"></MenuTabs>
    <CongestionTable v-if="dabeeoStore.selectedBtn !== 'direction'"></CongestionTable>
    <Navigate v-if="dabeeoStore.selectedBtn === 'direction'"></Navigate>
  </div>
</template>
<style scoped>
.location-box {
  display: flex;
  height: 2.3rem;
  background-color: transparent;
  justify-content: end;
}
.location {
  height: 2rem;
  width: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-white);
  border-radius: 1rem 1rem 1rem 1rem;
  margin-right: 10px;
  padding: 1px;
}
.gps {
  height: 25px;
  width: 25px;
}
.bottomSheet-container {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translate(-50%);
  width: 100vw;
  max-width: 430px;
  align-self: center;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    transparent 2.3rem,
    var(--bg-white) 2.3rem
  );
  border-bottom: 1px var(--bg-black);
  z-index: 1000;
  transition: transform 0.3s ease;
  overflow: hidden;
}
.location:hover {
  padding: 0;
  border: 1px solid var(--primary-hover);
}
.handle {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  width: 100%;
  border-radius: 20px 20px 0 0;
  background-color: var(--bg-white);
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.15);
}
</style>
