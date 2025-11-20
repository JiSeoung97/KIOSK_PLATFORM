<script setup lang="ts">
import { useUiStore } from '@/stores/ui'
import { useLanguageStore } from '@/stores/language'
import { computed } from 'vue'

const props = defineProps<{
  departureName: string
  eastData?: CongestionData
  westData?: CongestionData
}>()

const languageStore = useLanguageStore()
const uiStore = useUiStore()
const gate = computed((): string => {
  const key = props.departureName
  return languageStore.languageDatas[key as keyof typeof languageStore.languageDatas]
})
// 클릭 이벤트 emit
function handleClick(direction: 'east' | 'west') {
  uiStore.selectGate({
    departureNumber: props.departureName,
    direction,
  })
}
</script>

<template>
  <tr>
    <th class="departureName">{{ gate }}</th>

    <!-- 서편 -->
    <th class="eastWest" :class="{ skeleton: !westData }">
      <div v-if="westData?.isSmartPass" class="smartPass">Only SmartPass</div>
      <div v-if="westData?.isBest" class="like-icon">
        <img src="@/assets/images/like_icon.svg" /><span>Best</span>
      </div>
      <div
        v-if="westData"
        class="congestion"
        :class="{
          [westData.congestionLevel]: uiStore.isGateSelected(props.departureName, 'west'),
        }"
        @click="handleClick('west')"
      >
        <span class="">{{ languageStore.languageDatas.west }}</span>
        <span class="wait-time" :class="westData.congestionLevel">{{
          westData.waitTime + languageStore.languageDatas.minute
        }}</span>
      </div>
    </th>

    <!-- 동편 -->
    <th class="eastWest" :class="{ skeleton: !eastData }">
      <div v-if="eastData?.isSmartPass" class="smartPass">Only SmartPass</div>
      <div v-if="eastData?.isBest" class="like-icon">
        <img src="@/assets/images/like_icon.svg" /><span>Best</span>
      </div>
      <div
        v-if="eastData"
        class="congestion"
        :class="{
          [eastData.congestionLevel]: uiStore.isGateSelected(props.departureName, 'east'),
        }"
        @click="handleClick('east')"
      >
        <span>{{ languageStore.languageDatas.east }}</span>
        <span class="wait-time" :class="eastData.congestionLevel">{{
          eastData.waitTime + languageStore.languageDatas.minute
        }}</span>
      </div>
    </th>
  </tr>
</template>
<style scoped>
.congestion {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--bg-gray-light);
  border-radius: 0.5rem;
  height: 100%;
}
.congestion > span {
  display: flex;
  flex: 1;
  width: 50%;
}
.congestion > span:first-child {
  justify-content: end;
  color: var(--bg-black);
  font-weight: 400;
  font-size: 13px;
  padding-right: 3px;
}

.low {
  border-color: var(--congestion-low);
  color: var(--congestion-low);
}
.medium {
  border-color: var(--congestion-medium);
  color: var(--congestion-medium);
}
.high {
  border-color: var(--congestion-high);
  color: var(--congestion-high);
}
.veryhigh {
  border-color: var(--congestion-veryHigh);
  color: var(--congestion-veryHigh);
}
tr {
  width: 100%;
}
.departureName {
  width: 30%;
  font-weight: 500;
}
.eastWest {
  height: 2.75rem;
  width: 35%;
  text-align: center;
  position: relative;
  padding-top: 4px;
  padding-bottom: 4px;
}
.like-icon {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 11px;
  height: 1rem;
  width: 2.8rem;
  color: var(--bg-white);
  background-color: var(--primary);
  position: absolute;
  top: -0.3rem;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 0.5rem;
}
.like-icon > img {
  height: 0.5rem;
  width: 0.5rem;
  margin-right: 2px;
  border-radius: 50%;
}
.like-icon > span {
  font-size: 11px;
  text-align: center;
  font-family: 'Pretendard Variable';
  font-size: 11px;
  font-style: normal;
  font-weight: 500;
}
.smartPass {
  display: flex;
  width: 5rem;
  position: absolute;
  top: -0.3rem;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.6rem;
  justify-content: center;
  align-items: center;
  background-color: var(--bg-orange);
  color: var(--bg-white);
  border-radius: 4px 4px 0 0;
  height: 0.9rem;
}
</style>
