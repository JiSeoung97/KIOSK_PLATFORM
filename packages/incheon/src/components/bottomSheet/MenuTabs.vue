<script lang="ts" setup>
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
</script>
<template>
  <div class="menu">
    <div class="menuBtn">
      {{ languageStore.languageDatas.departureHallCongestion }}
    </div>
  </div>
</template>
<style scoped>
.menu {
  width: 100%;
  display: flex;
  flex-direction: row;
  text-align: center;
  min-height: 6vh;
}
.menuBtn {
  display: flex;
  width: 100%;
  height: auto;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 600;
  padding-bottom: 0;
}
</style>
