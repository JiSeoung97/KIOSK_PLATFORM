<script lang="ts" setup>
import { ref } from 'vue'
import { useLanguageStore } from '@/stores/language'
const emit = defineEmits<{
  activeTab: [menu: string]
}>()

const languageStore = useLanguageStore()

// 동적 클래스
const isActive = ref<boolean>(true)

// 탭 메뉴 클릭 이벤트
const handleTabClick = (menu: string) => {
  emit('activeTab', menu)
  isActive.value = menu === 'congestion'
}
</script>
<template>
  <div class="menu">
    <div :class="isActive ? 'menuBtn select' : 'menuBtn'" @click="handleTabClick('congestion')">
      {{ languageStore.languageDatas.departureHallCongestion }}
    </div>
    <div :class="!isActive ? 'menuBtn select' : 'menuBtn'" @click="handleTabClick('duration')">
      {{ languageStore.languageDatas.estimated }}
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
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.15);
}
.menuBtn {
  display: flex;
  height: auto;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  cursor: pointer;
  font-weight: bold;
}
.menuBtn:nth-child(1),
.menuBtn:nth-child(2) {
  width: 50%;
  padding-bottom: 2px;
  border-bottom: 1px solid #2121221a;
}

.menuBtn.select {
  padding-bottom: 0;
  border-bottom: 3px solid #212122;
}
</style>
