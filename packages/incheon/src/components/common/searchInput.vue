<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  search: 'map' | 'poi'
}>()

// Emit 정의
const emit = defineEmits<{
  updateData: [value: string] // 실시간 입력값 emit
  search: [value: string] // 검색 실행 (Enter 키)
}>()
const searchQuery = ref<string>('')

// 입력값 변경 시 실시간 emit
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  searchQuery.value = target.value
  //   emit('updateData', searchQuery.value)
}

// Enter 키 입력 시 검색 실행
const handleSearch = () => {
  emit('search', searchQuery.value)
}
</script>
<template>
  <div class="search-box" :class="{ 'search-box-map': props.search === 'map' }">
    <input
      class="search-input"
      :value="searchQuery"
      @input="handleInput"
      @keyup.enter="handleSearch"
      placeholder="Find a place"
    />
    <img src="@/assets/images/search.svg" />
  </div>
</template>
<style scoped>
.search-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 44px;
  width: calc(100% - 20px);
  max-width: 410px;
  background-color: var(--gray-150);
  margin: 10px;
  padding: 0 15px;
  font-size: 0.8rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  border-radius: 22px;
  z-index: 50;
  box-sizing: border-box;
}

.search-box-map {
  background-color: var(--bg-white);
  position: absolute;
  margin-top: 65px;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-weight: 400;
  font-size: 14px;
  background-color: transparent;
  color: var(--gray-600);
  padding: 0 10px;
}

.search-box img {
  width: 30px;
  height: 30px;
  flex-shrink: 0;
}
</style>
