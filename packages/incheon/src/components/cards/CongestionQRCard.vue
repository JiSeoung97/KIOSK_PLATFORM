<script setup>
import { computed } from 'vue'
// .mp4 대신 .webm 파일을 import 합니다.
import guideVideo from '@/assets/video/kiosk_bottom_guide.webm'

const props = defineProps({
  kiosk: {
    type: Number,
    default: 1,
  },
})

const qrImagePath = computed(() => `/images/QRCards/qr${props.kiosk}.svg`)
</script>

<template>
  <div class="congestion-qr-card">
    <div class="card-header">
      <div class="header-left">
        <span>출국장<br />혼잡도</span>
      </div>
      <div class="header-right">
        <p>Departure Hall Congestion</p>
        <p>出境大厅拥堵情况</p>
        <p>早く入れる出国口</p>
      </div>
    </div>

    <div class="qr-section">
      <img :src="qrImagePath" alt="QR Code" class="qr-image" />
    </div>

    <div class="guide-video-section">
      <video
        :src="guideVideo"
        autoplay
        loop
        muted
        playsinline
        class="guide-video"
      ></video>
    </div>
  </div>
</template>

<style scoped>
.congestion-qr-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 882px;
  height: 100%;
  padding: 48px 24px 32px;
  border-radius: 64px;
  background: #ffffff;
  box-shadow: 0 0 32px 0 rgba(0, 0, 0, 0.1);
  box-sizing: border-box;
}

.card-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 28px 36px;
  border-radius: 32px;
  background: #295ba7;
  width: 100%;
  box-sizing: border-box;
  gap: 56px;
}

.header-left {
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-left span {
  color: #fff;
  font-size: 56px;
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  white-space: nowrap;
}

.header-right {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}

.header-right p {
  color: #fff;
  font-size: 30px;
  font-weight: 600;
  margin: 0;
  opacity: 0.95;
  line-height: 1.2;
}

.qr-section {
  flex-grow: 1;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
}

.qr-image {
  width: 97%;
  height: 97%;
  object-fit: contain;
}

/* --- 최종 비디오 스타일 (호환성 + 성능) --- */
.guide-video-section {
  position: relative;
  width: 100%;
  height: 0;
  /* 정확한 비율 적용 (2040 / 1704 * 100) */
  padding-top: 119.72%; 
  background-color: #000;
  border-radius: 32px;
  overflow: hidden;
  flex-shrink: 0;
  margin-top: 16px;
  transform: translateZ(0);
}

.guide-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  will-change: transform;
}
</style>
