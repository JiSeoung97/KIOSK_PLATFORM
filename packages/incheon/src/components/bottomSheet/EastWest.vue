<script setup lang="ts">
import { ref, watch } from 'vue'

let props = defineProps({
  departureName: {
    type: String,
  },
  congestionLevel: {
    type: String,
  },
  congestion: {
    type: Number,
  },
  smartPass: {
    type: Boolean,
  },
})
let departureName = ref(props.departureName)
let congestion = ref(props.congestion)

watch(
  () => props.congestion,
  (newCongestion) => {
    congestion.value = newCongestion
  }
)
</script>

<template>
  <tr>
    <th class="departureName">{{ departureName }}</th>
    <th class="eastWest skeleton">
      <div class="congestion {{ props.congestionLevel }}"></div>
    </th>
    <th class="eastWest skeleton"><div class="congestion {{ props.congestionLevel }}"></div></th>
  </tr>
</template>
<style scoped>
.congestion.low {
  border-color: var(--congestion-low);
}
.congestion.medium {
  border-color: var(--congestion-medium);
}
.congestion.high {
  border-color: var(--congestion-high);
}
.congestion.veryHigh {
  border-color: var(--congestion-veryHigh);
}
tr {
  width: 100%;
}
.departureName {
  width: 30%;
}
.eastWest {
  height: 2.75rem;
  width: 35%;
}
</style>
