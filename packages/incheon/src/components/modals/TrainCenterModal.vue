<script lang="ts" setup>
import { computed, onMounted, onBeforeUnmount } from 'vue'
const props = defineProps<{
  kiosk: number
}>()
const emit = defineEmits<{
  (e: 'close'): void
}>()

const handleCloseModal = () => {
  emit('close')
}
const trainCenterImages: Record<number, string> = {
  5: new URL('@/assets/images/trainCenter5.gif', import.meta.url).href,
  6: new URL('@/assets/images/trainCenter6.gif', import.meta.url).href,
  7: new URL('@/assets/images/trainCenter7.gif', import.meta.url).href,
  8: new URL('@/assets/images/trainCenter8.gif', import.meta.url).href,
}

const trainCenterImage = computed(() => {
  return trainCenterImages[props.kiosk]
})

onMounted(() => {
  document.body.style.overflow = 'hidden'
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>
<template>
  <div id="trainCenterOverlay" class="modal-overlay" @click="handleCloseModal">
    <div id="trainCenterModal" class="modal" @click.stop>
      <div id="trainHeader">
        <span id="trainMap">출국장지도</span>
        <div id="trainClose" @click="handleCloseModal">&times;</div>
      </div>
      <img id="trainCenterImg" :src="trainCenterImage" />
      <div id="kioskImg"><img src="@/assets/images/kiosk.svg" />키오스크 화면</div>
      <div id="kioskFlag">현재 보시는 키오스크 화면 기준, 정면으로 직진하세요</div>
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
.modal {
  display: flex;
  flex-direction: column;
  top: 10rem;
  background-color: #fff;
  border-radius: 16px;
  padding: 24px 16px 16px;
  justify-content: center;
  align-items: center;
  width: 20rem;
  height: 18rem;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  position: relative;
}
#trainCenterModal {
  height: 29rem;
  width: 20rem;
  padding: 0px;
  top: 3rem;
}
#trainCenterImg {
  width: 100%;
  height: auto;
  object-fit: contain;
}
#trainHeader {
  display: flex;
  width: 90%;
  height: 50px;
  justify-content: space-between;
  margin-bottom: 0px;
  padding-left: 20px;
  padding-right: 20px;
  padding-top: 20px;
  margin-bottom: auto;
}
#trainClose {
  height: 30px;
  font-size: 25px;
  position: relative;
  color: #999;
  cursor: pointer;
  transition: color 0.2s;
}
#trainClose:hover {
  color: #333;
}
#trainMap {
  font-size: 20px;
  font-weight: 600;
  padding-top: 6px;
}

#kioskFlag {
  width: 13rem;
  height: 2.8rem;
  display: flex;
  padding: 0.88413rem 2.26667rem 0.8492rem 2rem;
  align-items: center;
  text-align: center;
  justify-content: center;
  border-radius: 0.44213rem;
  background: #eef3ff;
  color: #056cfe;
  font-family: Pretendard;
  font-size: 0.86667rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  margin-top: 8px;
  margin-bottom: 20px;
}

#kioskImg {
  display: flex;
  align-items: center;
}
#kioskImg > img {
  margin-right: 3px;
}
</style>
