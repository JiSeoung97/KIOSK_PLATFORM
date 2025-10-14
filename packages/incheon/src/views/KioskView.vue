<script setup>
// ... script 부분은 변경사항 없습니다 ...
import CongestionQRCard from '@/components/cards/CongestionQRCard.vue'
import { useWeather } from '@/composables/useWeather'
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const kiosk = ref(Number(route.params.kioskNum) || 1)
const currentTime = ref('')

const { weather } = useWeather()

const updateTime = () => {
  const now = new Date()
  const month = now.getMonth() + 1
  const day = now.getDate()
  let hours = now.getHours()
  const minutes = now.getMinutes().toString().padStart(2, '0')
  const ampm = hours >= 12 ? 'PM' : 'AM'
  hours = hours % 12
  hours = hours ? hours : 12
  currentTime.value = `${month}. ${day} ${ampm} ${hours}:${minutes}`
}

let clockInterval = null

onMounted(() => {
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

  updateTime()
  clockInterval = setInterval(updateTime, 1000)

  const videoElement = document.querySelector('video')
  if (videoElement) {
    videoElement.play().catch((error) => {
      console.error('비디오 자동 재생 실패:', error)
    })
  }
})

onUnmounted(() => {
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
        <div v-if="weather" class="loca box">
          <img src="@/assets/images/location-icon.svg" alt="Location" class="icon" />
          <span>{{ weather.location }}</span>
          <span class="divider">|</span>
          <img src="@/assets/images/temperature-icon.svg" alt="Temperature" class="icon" />
          <span>{{ weather.temperature }}</span>
          <span class="divider">|</span>
          <img src="@/assets/images/humidity-icon.svg" alt="Humidity" class="icon" />
          <span>{{ weather.humidity }}</span>
        </div>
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
        </div>
        <div class="content-column right">
          <congestion-q-r-card :kiosk="kiosk"></congestion-q-r-card>
          <div id="ino-box">
            <img class="logo-img" src="/images/ife_logo.png" alt="IFEZ" />
            <img class="logo-img" src="/images/stup_logo.png" alt="START-UP PARK" />
            <img class="logo-img" src="/images/ino_logo.svg" alt="INO" />
            <img class="logo-img" src="/images/icn_logo.svg" alt="Incheon Airport" />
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
  background: #000;
}

main {
  width: 2160px;
  height: 2920px;
  background-image: url('/images/backgroundImg.png');
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  transform-origin: center center;
  flex-shrink: 0;
}

header {
  display: flex;
  justify-content: space-between;
  width: 100%;
  height: 260px;
  padding: 0 73px;
  box-sizing: border-box;
}

#contents {
  flex-grow: 1;
  width: 100%;
  display: flex;
  flex-direction: row;
}

.content-column {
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

.content-column.right {
  flex: 0.475;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 0;
}
.content-column.right > :first-child {
  flex-grow: 1;
}

.content-column video {
  width: 100%;
  object-fit: contain;
  transform: translateZ(0);
  will-change: transform;
}

#ino-box {
  display: flex;
  align-items: center;
  margin-left: auto;
  gap: 40px;
  margin-top: 93px;
  margin-right: 73px;
  margin-bottom: 150px;
  flex-shrink: 0;
}

#ino-box .logo-img {
  height: 80px;
  width: auto;
  object-fit: contain;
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
  gap: 20px;
  border-radius: 120px;
  opacity: 0.9;
  background: rgba(66, 128, 179, 0.5);
  margin-top: 106px;
  white-space: nowrap;
}

.loca.box {
  gap: 15px;
}

.loca.box .icon {
  width: 56px;
  height: 56px;
}

.loca.box .divider {
  margin: 0 10px;
  opacity: 0.7;
}
</style>
