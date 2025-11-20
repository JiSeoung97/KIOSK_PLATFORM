<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  congestion: 'low' | 'medium' | 'high' | 'veryhigh'
  congestionData: CongestionData
  marker: naver.maps.Marker
  languageDatas: any
  distance: number
}>()

const parseGateNumber = (gateNumber: string) => {
  // 숫자 추출 (1~6)
  const numberMatch = gateNumber.match(/(\d+)/)
  const num = numberMatch ? parseInt(numberMatch[1]) : 1

  // 동편/서편 판단

  let direction = 'east'
  if (gateNumber.includes('서편')) {
    direction = 'west'
  } else if (gateNumber.includes('동편')) {
    direction = 'east'
  }

  return { num, direction }
}

const translatedGateName = computed(() => {
  const { num, direction } = parseGateNumber(props.congestionData.gateNumber)

  // languageDatas에서 가져오기
  const gateKey = `gate${num}` as keyof typeof props.languageDatas
  const gateName = props.languageDatas[gateKey] || `Gate ${num}`
  const directionName = props.languageDatas[direction] || direction

  return `${gateName} ${directionName}`
})

const formattedDistance = computed(() => {
  return props.distance.toLocaleString()
})

const emits = defineEmits<{
  color: string
}>()
</script>
<template>
  <div class="info-window" :class="props.congestion">
    <h3>{{ translatedGateName }}</h3>
    <span class="congestion">
      <span class="status" :class="props.congestion"></span>
      {{ props.congestionData.waitTime }}
      {{ props.languageDatas.minute }}
    </span>
    <span class="distance">
      {{ props.languageDatas.distance }}
      : {{ formattedDistance }} m
    </span>
  </div>
</template>
<style scoped>
.info-window {
  padding: 10px;
  max-width: 600px;
  background-color: var(--bg-white);
  border-radius: 15px;
  align-items: center;
  justify-content: center;
  border: 3px solid var(--bg-white);
  transform: translateY(1px);
}

.info-window h3 {
  text-align: center;
  margin-top: 5px;
  margin-bottom: 5px;
}
.info-window.shadow {
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.15);
}

.info-window.low {
  border-color: var(--congestion-low);
}
.info-window.medium {
  border-color: var(--congestion-medium);
}
.info-window.high {
  border-color: var(--congestion-high);
}
.info-window.veryhigh {
  border-color: var(--congestion-veryHigh);
}
.info-window .status {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 5px 5px 5px 5px;
  margin-right: 5px;
}

.info-window .status.low {
  background-color: var(--congestion-low);
}

.info-window .status.medium {
  background-color: var(--congestion-medium);
}

.info-window .status.high {
  background-color: var(--congestion-high);
}
.info-window .status.veryhigh {
  background-color: var(--congestion-veryHigh);
}

.congestion {
  display: flex;
  align-items: center;
  justify-content: center;
}
.distance {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 5px;
  margin-top: 5px;
  color: var(--gray-850);
}
</style>
