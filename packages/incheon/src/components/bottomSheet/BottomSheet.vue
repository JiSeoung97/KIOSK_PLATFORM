<script setup lang="ts">
import Congestion from './Congestion.vue'
</script>
<template>
  <div class="bottomSheet-container">
    <Congestion></Congestion>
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
