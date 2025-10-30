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
    <table class="tab">
      <tbody>
        <tr>
          <th id="congestionEx">
            • 제1여객터미널 혼잡도
            <span class="questionMark">?</span>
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
.questionMark {
  display: flex;
  height: 12px;
  width: 12px;
  padding-left: 2.8px;
  align-items: center;
  text-align: center;
  justify-content: center;
  border-radius: 6px;
  border: 0.86px solid #808080 !important;
  font-size: 10.29px;
}
.congestionEx {
  display: flex;
  justify-content: baseline;
  align-items: center;
  font-size: 12px;
  color: #00000080;
  font-weight: 500;
  width: 50%;
  justify-content: center;
}
.tab {
  display: flex;
  width: 100%;
}
th {
  flex: 1;
}
</style>
