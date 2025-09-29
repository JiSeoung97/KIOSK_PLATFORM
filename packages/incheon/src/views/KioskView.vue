<script setup>
// 스크립트 로직
import CongestionQRCard from '@/components/CongestionQRCard.vue'
import WeatherCard from '@/components/WeatherCard.vue'
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
// {{route.params.kioskNm}}
const route = useRoute()
let kiosk = ref(Number(route.params.kioskNum) || 1)
// onMounted(() => {
//   // 화면 크기에 맞게 자동 스케일 조정
//   const adjustToKiosk = () => {
//     const main = document.querySelector('main')
//     const targetWidth = 2160
//     const targetHeight = 2920
//     const screenWidth = window.innerWidth
//     const screenHeight = window.innerHeight

//     // 화면 비율에 맞게 스케일 계산
//     const scaleX = screenWidth / targetWidth
//     const scaleY = screenHeight / targetHeight
//     const scale = Math.min(scaleX, scaleY)

//     if (main) {
//       main.style.transform = `scale(${scale})`
//       console.log(`키오스크 스케일 적용: ${scale}`)
//     }
//   }

//   adjustToKiosk()
//   window.addEventListener('resize', adjustToKiosk)
// })
</script>

<template>
  <main>
    <header>
      <div class="time box">
        <svg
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
      <span class="loca box">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="52"
          viewBox="0 0 40 52"
          fill="none"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M19.8396 14.8537C17.1684 14.8537 15.0033 17.0188 15.0033 19.69C15.0033 22.3613 17.1684 24.5263 19.8396 24.5263C22.5109 24.5263 24.6759 22.3613 24.6759 19.69C24.6759 17.0188 22.5109 14.8537 19.8396 14.8537ZM19.8396 27.7506C15.3886 27.7506 11.7791 24.1427 11.7791 19.69C11.7791 15.2374 15.3886 11.6295 19.8396 11.6295C24.2906 11.6295 27.9001 15.2374 27.9001 19.69C27.9001 24.1427 24.2906 27.7506 19.8396 27.7506ZM19.8396 0.344818C9.15621 0.344818 0.494385 9.00664 0.494385 19.69C0.494385 27.7796 16.6235 51.9498 19.8396 51.9321C23.0058 51.9498 39.1848 27.6699 39.1848 19.69C39.1848 9.00664 30.523 0.344818 19.8396 0.344818Z"
            fill="white"
          />
        </svg>
        Korea</span
      >
    </header>
    <div id="contents">
      <div id="gifImg" class="content">
        <video
          src="/video/invisibleEx.webm"
          width="100%"
          height="100%"
          autoplay
          muted
          loop
          playsinline
        ></video>
      </div>
      <div class="content">
        <div id="weathers">
          <weather-card></weather-card>
          <weather-card></weather-card>
        </div>
        <congestion-q-r-card :kiosk="kiosk"></congestion-q-r-card>
        <div id="ino-box">
          <img id="ino" src="/images/ino_logo.svg" />
          <img src="/images/icn_logo.svg" />
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
:root {
  --kiosk-width: 2160px;
  --kiosk-height: 2920px;
  font-size: 15px !important;
}

main {
  /* width: 144rem;
  height: 194rem; */
  /* width: 2160px;
  height: 2920px; */
  width: 100vw;
  height: 100vh;
  background-image: url('/images/backgroundImg.svg');
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  /* 뷰포트 크기에 맞게 스케일 조정 */
  /* transform-origin: top left; */
  font-size: 15px;
}

/* 또는 뷰포트 단위 사용 */
/* @media (aspect-ratio: 2160/2920) {
  main {
    width: 100vw;
    height: 100vh;
  }
} */

/* 터치 스크롤 부드럽게 */
body.kiosk-view {
  -webkit-overflow-scrolling: touch;
  scroll-behavior: smooth;
}

header {
  display: flex;
  justify-content: space-between;
  /* height: 17.3908rem; */
  /* width: 144rem; */
  width: 100%;
  height: 260px;
}

video {
  /* width: 70.82306rem;
  height: 166.88075rem; */
  width: 100%;
  height: auto;
  max-height: 100%;
  object-fit: contain;
}
#contents {
  width: 100%;
  /* height: 100vh; */
  /* height: calc(2920px - 260px); */
  /* flex: 1; */
  flex-grow: 1;
  display: flex;
  flex-direction: row;
  position: relative;
}
#weathers {
  display: flex;
  flex-direction: row;
  gap: 54px;
  margin-bottom: 54px;
}
#gifImg {
  padding: 0;
  /* width: 1080px; */
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}
#ino {
  display: inline-flex;
  align-items: center;
}
#ino-box {
  display: flex;
  margin-left: auto;
  margin-top: auto;
  gap: 59.815px;
}
.content {
  flex-direction: column;
  /* width: 72rem; */
  /* width: 1080px; */
  /* height: 2670px; */
  flex: 1;
  display: flex;
  /* padding: 0.51925rem 5.76344rem 9.03731rem 5.60769rem; */
  padding: 8px 86px 135px 84px;
  position: relative;
  flex-direction: column;
  /* align-items: center; */
}
.box {
  display: inline-flex;
  color: #fff;
  font-family: 'Pretendard Variable';
  /* font-size: 3.625rem; */
  font-size: 54px;
  font-style: normal;
  font-weight: 700;
  /* height: 4.5625rem; */
  height: 65px;
  /* padding: 1rem 3rem; */
  padding: 15px 45px;
  justify-content: center;
  align-items: center;
  /* gap: 2rem; */
  gap: 30px;
  /* border-radius: 8rem; */
  border-radius: 120px;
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
