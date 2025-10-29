<script setup lang="ts">
import EastWest from './EastWest.vue'
import { useCongestionStore } from '@/stores/congestion'
import { useUiStore } from '@/stores/ui'
import { onMounted, onUnmounted } from 'vue'

// 추후 현재시간 로직 추가 이후 사용
// let updateTime = ref<number>()

const congestionStore = useCongestionStore()
const uiStore = useUiStore()

function handleClickOutside(event: MouseEvent) {
  const target = event.target as HTMLElement

  // 클릭한 곳이 .congestion 또는 그 내부인지 확인
  const congestionElement = target.closest('.congestion')

  // .congestion이 아니면 선택 해제
  if (!congestionElement) {
    uiStore.clearSelectedGate()
  }
}

// onMounted에서 데이터 로드
onMounted(async () => {
  await congestionStore.fetchCongestionData()
  window.addEventListener('click', handleClickOutside, true)
})
onUnmounted(() => {
  window.removeEventListener('click', handleClickOutside, true)
})
</script>

<template>
  <div class="tabs">
    <table>
      <tbody>
        <tr>
          <th id="congestionEx">
            • 제1여객터미널 혼잡도
            <span id="questionMark">?</span>
          </th>
          <th><p id="nTime"></p></th>
        </tr>
      </tbody>
    </table>
  </div>
  <table id="contents" class="congestion-content hidden">
    <EastWest
      v-for="group in congestionStore.departureGroups"
      :key="group.departureNumber"
      :departure-name="group.departureName"
      :east-data="group.east"
      :west-data="group.west"
    />
  </table>
</template>
<style scoped>
#contents {
  width: 100%;
}
.tabs {
  border-bottom: 1px solid var(--bg-gray-light);
  margin-bottom: 3px;
}
</style>
