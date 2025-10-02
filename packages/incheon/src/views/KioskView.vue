<script setup>
import CongestionQRCard from '@/components/cards/CongestionQRCard.vue'
import WeatherCard from '@/components/cards/WeatherCard.vue'
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const kiosk = ref(Number(route.params.kioskNum) || 1)
const currentTime = ref('')

// --- 시간 로직 ---
const updateTime = () => {
  const now = new Date()
  const month = now.getMonth() + 1
  const day = now.getDate()
  let hours = now.getHours()
  const minutes = now.getMinutes().toString().padStart(2, '0')
  const seconds = now.getSeconds().toString().padStart(2, '0') // For testing
  const ampm = hours >= 12 ? 'PM' : 'AM'
  hours = hours % 12
  hours = hours ? hours : 12 // the hour '0' should be '12'
  // currentTime.value = `${month}. ${day} ${ampm} ${hours}:${minutes}`;
  currentTime.value = `${month}. ${day} ${ampm} ${hours}:${minutes}:${seconds}` // Show seconds for easy testing
}

let clockInterval = null

// --- 라이프사이클 훅 ---
onMounted(() => {
  // Layout Scaling Logic
  const mainElement = document.querySelector('main')
  if (!mainElement) return

  const adjustLayout = () => {
    const targetWidth = 2160
    const targetHeight = 2920
    const windowWidth = window.innerWidth
    const windowHeight = window.innerHeight

    const scaleX = windowWidth / targetWidth
    const scaleY = windowHeight / targetHeight
    const scale = Math.min(scaleX, scaleY)

    mainElement.style.transform = `scale(${scale})`
  }

  adjustLayout()
  window.addEventListener('resize', adjustLayout)

  // Clock Logic
  updateTime()
  clockInterval = setInterval(updateTime, 1000) // 1000ms = 1 second for testing

  // 비디오 재생 시도
  const videoElement = document.querySelector('video')
  if (videoElement) {
    videoElement.play().catch((error) => {
      console.error('비디오 자동 재생 실패:', error)
      // 자동 재생이 정책에 의해 막혔을 때 에러가 발생합니다.
      // 여기에 재생 실패 시 보여줄 정적 이미지 처리 로직을 넣을 수 있습니다.
    })
  }
})

onUnmounted(() => {
  // Cleanup logic must be at the top level of setup
  window.removeEventListener('resize', () => {})
  clearInterval(clockInterval)
})
</script>

<template>
  <div class="kiosk-wrapper">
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
          <span>{{ currentTime }}</span>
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
        <div class="content-column">
          <video
            src="/video/sequence.webm"
            autoplay
            muted
            loop
            playsinline
            style="background-color: transparent"
          ></video>
          <!-- <img id="gifImg" src="/video/sequence.gif" /> -->
        </div>
        <div class="content-column">
          <div id="weathers">
            <weather-card period="morning"></weather-card>
            <weather-card period="afternoon"></weather-card>
          </div>
          <congestion-q-r-card :kiosk="kiosk"></congestion-q-r-card>
          <div id="ino-box">
            <img id="ino" src="/images/ino_logo.svg" />
            <img src="/images/icn_logo.svg" />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.kiosk-wrapper {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  background: #000; /* Black background for letterboxing */
}

main {
  width: 2160px;
  height: 2920px;
  background-image: url('/images/backgroundImg.png');
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  transform-origin: center center; /* Scale from the center */
  flex-shrink: 0;
}

header {
  display: flex;
  justify-content: space-between;
  width: 100%;
  height: 260px;
  padding: 0 73px; /* Add some padding */
  box-sizing: border-box;
}

#contents {
  flex-grow: 1;
  width: 100%;
  display: flex;
  flex-direction: row;
}

.content-column {
  /* flex: 1; 50% width */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
}
.content-column:first-child {
  flex: 0.525;
}
.content-column:last-child {
  flex: 0.475;
}

.content-column video {
  width: 100%;
  height: 100%;
  object-fit: contain;

  transform: translateZ(0);
  will-change: transform;
}

#weathers {
  display: flex;
  flex-direction: row;
  width: 882px;
  justify-content: space-between;
  margin-bottom: 54px;
}

#ino-box {
  display: flex;
  margin-top: auto;
  margin-left: auto;
  gap: 59.815px;
  margin-right: 73px;
  margin-bottom: 150px;
}

.box {
  display: inline-flex;
  color: #fff;
  font-family: 'Pretendard Variable';
  font-size: 54px;
  font-style: normal;
  font-weight: 700;
  height: 65px;
  padding: 15px 45px;
  justify-content: center;
  align-items: center;
  gap: 30px;
  border-radius: 120px;
  opacity: 0.9;
  background: rgba(66, 128, 179, 0.5);
  margin-top: 106px;
}
#gifImg {
  display: flex;
  width: 100%;
  object-fit: contain;
}
.icon {
  height: 2.87575rem;
  width: 2.87575rem;
}
</style>
