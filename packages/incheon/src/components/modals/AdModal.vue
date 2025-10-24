<script lang="ts" setup>
import { onMounted, onBeforeUnmount, computed } from 'vue'
const props = defineProps<{
  name: '환전소' | '도시락' | '로밍센터' | '식당가'
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const adModalImgs: Record<string, string> = {
  환전소: new URL('@/assets/images/exchangeModalImg.svg', import.meta.url).href,
  식당가: new URL('@/assets/images/foodModalImg.svg', import.meta.url).href,
  로밍센터: new URL('@/assets/images/roamModalImg.svg', import.meta.url).href,
  도시락: new URL('@/assets/images/roamModalImg.svg', import.meta.url).href,
}

const adModalImg = computed(() => {
  return adModalImgs[props.name]
})
const handleCloseModal = () => {
  emit('close')
}

const handleRecoBtn = () => {
  window.open('https://test.drarr0cp4471y.amplifyapp.com/incheon_airport')
}
onMounted(() => {
  document.body.style.overflow = 'hidden'
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>
<template>
  <div id="adModal" class="modal-overlay" @click="handleCloseModal">
    <div class="modal-content" @click.stop>
      <span id="modalClose">
        <div class="modal-close" @click="handleCloseModal">&times;</div>
      </span>
      <div id="modal-contents">
        <div id="imgBox">
          <img id="modelImg" :src="adModalImg" />
        </div>
        <div id="modalText">
          <p id="modalTryMeal">대기시간 동안 식사 계획이 필요하세요?</p>
          <p id="modalTitle">추천 맛집부터 리뷰 정보를 알려드려요!</p>
        </div>
        <button id="reco" @click="handleRecoBtn">
          더 알아보기<img id="arrow-right" loading="lazy" src="@/assets/images/more.svg" />
        </button>
      </div>
    </div>
  </div>
</template>
<style scoped>
.modal-overlay {
  visibility: visible;
  opacity: 1;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex; /* 숨김 상태 */
  background-color: var(--bg-black-light);
  justify-content: center;
  z-index: 4000;
  padding-top: 20px;
  transition:
    visibility 0.3s ease-in-out,
    opacity 0.3s ease-in-out;
}
.modal-close {
  position: absolute;
  top: 12px;
  right: 16px;
  font-size: 20px;
  color: var(--gray-400);
  cursor: pointer;
  transition: color 0.2s;
}
.modal-close:hover {
  color: var(--gray-800);
}
.modal-content {
  top: 2.5rem;
  background: var(--bg-white);
  border-radius: 1rem;
  width: 19rem;
  height: 22rem; /* 필요에 따라 조절 */
  padding: 1rem;
  position: relative;
}
#imgBox {
  display: inline-flex;
  height: 8rem;
  width: 100%;
  margin-bottom: 1rem;
  align-items: center;
  justify-content: center;
}
#modalTryMeal {
  text-align: center;
  margin-bottom: 1rem;
  font-size: 1.25rem;
  font-weight: bold;
}
#modalTitle {
  text-align: center;
  margin-bottom: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: var(--bg-black-light);
}
#modelImg {
  height: 6rem;
  width: 80%;
}
#modalClose {
  padding-top: 5px;
  padding-right: 5px;
  display: flex;
  justify-content: right;
}
#modal-contents {
  display: flex;
  flex-direction: column;
  height: 100%;
  align-items: center;
}
#modalText {
  flex: 1;
}

#reco {
  margin-bottom: 2.5rem;
  margin-top: auto;
  padding-top: 5px;
  padding-bottom: 5px;
  font-weight: bold;
  font-size: 1.25rem;
  height: 3rem;
  width: 90%;
  border-radius: 5px;
  border: 3px;
  border-color: var(--primary-dark);
  color: var(--bg-white);
  background-color: var(--primary-dark);
}
</style>
