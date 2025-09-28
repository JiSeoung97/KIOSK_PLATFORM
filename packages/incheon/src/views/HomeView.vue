<script setup>
// 스크립트 로직
import CongestionQRCard from '@/components/CongestionQRCard.vue'
import WeatherCard from '@/components/WeatherCard.vue'
// {{route.params.kioskNm}}
</script>

<template>
  <main>
    <header>
      <div class="time box">
        <svg
          class="time icon"
          xmlns="http://www.w3.org/2000/svg"
          width="62"
          height="62"
          viewBox="0 0 62 62"
          fill="none"
        >
          <path
            d="M31.1831 7.94772C43.8887 7.9479 54.1889 18.2479 54.189 30.9536C54.189 43.6593 43.8888 53.9593 31.1831 53.9594C18.4773 53.9594 8.17725 43.6594 8.17725 30.9536C8.17732 18.2478 18.4773 7.94772 31.1831 7.94772ZM31.1831 14.3383C29.7713 14.3383 28.6265 15.4832 28.6265 16.895V30.3149C28.6266 32.0794 30.0573 33.51 31.8218 33.5102H40.1294C41.5408 33.5101 42.6857 32.3659 42.686 30.9546C42.686 29.5429 41.541 28.3981 40.1294 28.3979H33.7397V16.895C33.7397 15.4833 32.5947 14.3385 31.1831 14.3383Z"
            fill="white"
          />
        </svg>
        <span>9. 23 PM 3: 36</span>
      </div>
      <span class="loca box"
        ><img class="time icon" src="../../public/images/headers/location.svg" /> Korea</span
      >
    </header>
    <div id="contents">
      <div id="gifImg" class="content">
        <video
          src="../../public/video/invisibleEx.webm"
          width="100%"
          height="100%"
          autoplay
          muted
          loop
          playsinline
        >
          동영상을 재생할 수 없습니다.
        </video>
      </div>
      <div class="content">
        <div id="weathers">
          <weather-card></weather-card>
          <weather-card></weather-card>
        </div>
        <congestion-q-r-card></congestion-q-r-card>
        <div id="ino-box">
          <img id="ino" src="../../public/images/INO_Airport_ICO.svg" />
        </div>
      </div>
    </div>
  </main>
</template>

<style>
html {
  background-image: url('../../public/images/backgroundImg.jpg');
}
header {
  display: flex;
  justify-content: space-between;
  height: 17.3908rem;
  width: 144rem;
}

video {
  width: 70.82306rem;
  height: 166.88075rem;
  object-fit: contain;
}
#contents {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: row;
}
#weathers {
  display: flex;
  flex-direction: row;
  gap: 54px;
  margin-bottom: 54px;
}
#gifImg {
  padding: 0;
}
#ino {
  display: inline-flex;
  align-items: center;
  gap: 59.815px;
}
#ino-box {
  margin-left: auto;
  margin-top: auto;
}
.content {
  flex-direction: column;
  width: 72rem;
  height: 2670px;
  display: flex;
  padding: 0.51925rem 5.76344rem 9.03731rem 5.60769rem;
  flex-direction: column;
  align-items: center;
}
.box {
  display: inline-flex;
  color: #fff;
  font-family: 'Pretendard Variable';
  font-size: 3.625rem;
  font-style: normal;
  font-weight: 700;
  height: 4.5625rem;
  padding: 1rem 3rem;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  border-radius: 8rem;
  opacity: 0.9;
  background: rgba(66, 128, 179, 0.5);
  margin-top: 106px;
}

.icon {
  height: 2.87575rem;
  width: 2.87575rem;
}
.box:first-child {
  margin-left: 109px;
}
.box:last-child {
  margin-right: 91.38px;
}
</style>
