<script setup lang="ts">
import CongestionTable from './CongestionTable.vue'
import MenuTabs from './MenuTabs.vue'
import { ref } from 'vue'
import { useUiStore } from '@/stores/ui'
import { useMapStore } from '@/stores/map'

const activeTab = ref<string>('congestion')
const uiStore = useUiStore()
const mapStore = useMapStore()

const handleActiveTab = (active: string) => {
  activeTab.value = active
  if (active == 'duration' && mapStore.boardingGateNums != null) {
    uiStore.openGateModal()
  }
}
</script>
<template>
  <div class="bottomSheet-container">
    <MenuTabs @active-tab="handleActiveTab"></MenuTabs>
    <CongestionTable v-if="activeTab === 'congestion'"></CongestionTable>
    <!--
    추후 구현 예정
    <estimate><estimate>
    -->
  </div>
</template>
<style scoped>
.bottomSheet-container {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translate(-50%);
  width: 100vw;
  max-width: 430px;
  min-height: 25rem;
  align-self: center;
  background-color: var(--bg-white);
  border-bottom: 1px var(--bg-black);
  z-index: 1000;
  transition: transform 0.3s ease;
  overflow: hidden;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.15);
}
</style>
