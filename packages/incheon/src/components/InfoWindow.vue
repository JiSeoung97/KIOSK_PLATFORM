<script setup lang="ts">
import { useLanguageStore } from '@/stores/language'

const props = defineProps<{
  congestion: 'low' | 'medium' | 'high' | 'veryhigh'
  congestionData: CongestionData
}>()

const languageStore = useLanguageStore()
</script>
<template>
  <div class="info-window" :class="props.congestion">
    <h3>{{ languageStore.languageDatas.departurehall }}</h3>
    <span class="status" :class="props.congestion"></span>
    {{ congestionData.waitTime }}
    {{ languageStore.languageDatas.minute }}
    <p>
      {{ languageStore.languageDatas.distance }}
      : {{}} m
    </p>
  </div>
</template>
<style scoped>
.info-window {
  padding: 10px;
  max-width: 250px;
}

.info-window h3 {
  text-align: center;
  margin-bottom: 5px;
}
.info-window.shadow {
  border-color: var(--bg-white);
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.15);
}
.info-window p {
  margin-bottom: 5px;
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
</style>
