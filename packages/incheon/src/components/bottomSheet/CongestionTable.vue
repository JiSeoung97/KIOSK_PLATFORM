<script setup lang="ts">
import EastWest from './EastWest.vue'
import { ref } from 'vue'

let departure = ref(['1출국장', '2출국장', '3출국장', '4출국장', '5출국장'])

// 추후 현재시간 로직 추가 이후 사용
// let updateTime = ref<number>()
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
    <EastWest v-for="value in departure" :departure-name="value"></EastWest>
  </table>
</template>
<style scoped>
#contents {
  width: 100%;
}
</style>
