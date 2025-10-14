<script setup>
import { computed } from 'vue'
// import guideVideo from '@/assets/video/kiosk_bottom_guide.mp4' // 영상 임포트 임시 주석 처리
import testImage from '@/assets/images/temperature-icon.svg' // 테스트용 이미지 임포트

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
    <!-- ... 상단은 동일 ... -->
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

    <!-- 하단 가이드 영상 섹션 대신 테스트 이미지 표시 -->
    <div class="guide-video-section">
      <img
        :src="testImage"
        alt="Test Image"
        style="width: 200px; height: 200px; background: white"
      />
      <p style="color: black; text-align: center">테스트 이미지가 보이나요?</p>
      <!-- <video
        :src="guideVideo"
        autoplay
        loop
        muted
        playsinline
        class="guide-video"
      ></video> -->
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
}

.guide-video {
  width: 100%;
  height: auto;
  display: block;
}
</style>
