<!-- 추후 개발 예정 -->
<script lang="ts" setup>
import { ref } from 'vue'

const emit = defineEmits<{
  activeTab: [menu: string]
}>()

// 동적 클래스
const isActive = ref<boolean>(true)

// 탭 메뉴 클릭 이벤트
const handleTabClick = (menu: string) => {
  emit('activeTab', menu)
  isActive.value = menu === 'congestion'
}
</script>
<template>
  <table id="menu" class="peek">
    <tbody>
      <tr>
        <th :class="isActive ? 'menuBtn select' : 'menuBtn'" @click="handleTabClick('congestion')">
          출국장 혼잡도
        </th>
        <th :class="!isActive ? 'menuBtn select' : 'menuBtn'" @click="handleTabClick('duration')">
          예상 소요 시간
        </th>
      </tr>
    </tbody>
  </table>
</template>
<style scoped>
#menu {
  width: 100%;
  text-align: center;
  min-height: 6vh;
}
.menuBtn {
  height: 100%;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  cursor: pointer;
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
