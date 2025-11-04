<script setup lang="ts">
import CongestionTable from './CongestionTable.vue'
import MenuTabs from './MenuTabs.vue'
import { ref } from 'vue'
import { useUiStore } from '@/stores/ui'
import { useMapStore } from '@/stores/map'
import { useLocation } from '@/composables/useLocation'
import { useLocationStore } from '@/stores/location'

const activeTab = ref<string>('congestion')

const locationStore = useLocationStore()
const uiStore = useUiStore()
const mapStore = useMapStore()
const location = useLocation()

const handleActiveTab = (active: string) => {
  activeTab.value = active
  if (active == 'duration' && mapStore.boardingGateNums != null) {
    uiStore.openGateModal()
  }
}
const handleLocation = async () => {
  console.log('location')
  const userLocation = await location.getCurrentPosition()
  if (userLocation) {
    const userPosition = { lat: userLocation.lat, lng: userLocation.lng }
    mapStore.center = userPosition
    locationStore.setUserPosition(userPosition)
    mapStore.markerDatas.push({
      position: userPosition,
      title: 'user',
      icon: '<img src="/src/assets/images/user_Location.svg" style="width:30px;height:30px;position:fixed;z-index:10">',
    })
    console.log('markerData 추가')
  }
}
</script>
<template>
  <div class="bottomSheet-container">
    <div class="location-box">
      <div class="location" @click="handleLocation">
        <img class="gps" src="@/assets/images/gps_black.svg" />
      </div>
    </div>
    <MenuTabs @active-tab="handleActiveTab"></MenuTabs>
    <CongestionTable v-if="activeTab === 'congestion'"></CongestionTable>
    <!--
    추후 구현 예정
    <estimate><estimate>
    -->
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
  min-height: 25rem;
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
</style>
