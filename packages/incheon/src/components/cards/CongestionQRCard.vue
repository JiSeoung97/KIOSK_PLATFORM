<script setup>
import { computed } from 'vue'
import guideVideo from '@/assets/video/kiosk_bottom_guide.mp4'

const props = defineProps({
  kiosk: {
    type: Number,
    default: 1, // 기본값으로 1번 키오스크 설정
  },
})

// kiosk prop에 따라 동적으로 QR 이미지 경로 계산
const qrImagePath = computed(() => `/images/QRCards/qr${props.kiosk}.svg`)
</script>

<template>
  <div class="congestion-qr-card">
    <!-- 상단 타이틀 -->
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

    <!-- QR 코드 섹션 -->
    <div class="qr-section">
      <img :src="qrImagePath" alt="QR Code" class="qr-image" />
    </div>

    <!-- 하단 가이드 영상 섹션 -->
    <div class="guide-video-section">
      <video :src="guideVideo" autoplay loop muted playsinline class="guide-video"></video>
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

/* 오른쪽: 다국어 */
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

.card-header span {
  color: #fff;
  font-size: 52px;
  font-weight: 700;
  line-height: 1.3;
}

.card-header p {
  color: #fff;
  font-size: 30px;
  font-weight: 600;
  margin: 0;
  opacity: 0.9;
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

.qr-description {
  font-size: 32px;
  font-weight: 600;
  color: #333;
}

.guide-video-section {
  width: 100%;
  flex-shrink: 0;
  border-radius: 32px;
  overflow: hidden;
  margin-top: 16px;
  transform: translateZ(0); /* 하드웨어 가속 유도 */
}

.guide-video {
  width: 100%;
  height: auto;
  display: block;
  will-change: transform; /* 렌더링 최적화 암시 */
}
</style>
