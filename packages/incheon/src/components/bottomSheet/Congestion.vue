<script setup lang="ts">
import EastWest from './EastWest.vue'
import { ref } from 'vue'

let departure = ref(['1출국장', '2출국장', '3출국장', '4출국장', '5출국장'])
</script>

<template>
  <table id="contents" class="congestion-content hidden">
    <EastWest v-for="value in departure"></EastWest>
  </table>
</template>
<style scoped>
#contents {
  width: 100%;
}
</style>
