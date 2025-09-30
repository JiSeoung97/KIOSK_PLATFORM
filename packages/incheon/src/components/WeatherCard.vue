<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

const props = defineProps({
  period: {
    type: String,
    required: true, // morning or afternoon
  },
})

const isLoading = ref(true)
const error = ref(null)
const weatherData = ref(null)

// WMO 날씨 코드에 대한 설명 매핑
const weatherCodeMap = {
  0: { ko: '맑음', en: 'Clear sky' },
  1: { ko: '대체로 맑음', en: 'Mainly clear' },
  2: { ko: '구름 조금', en: 'Partly cloudy' },
  3: { ko: '흐림', en: 'Overcast' },
  45: { ko: '안개', en: 'Fog' },
  48: { ko: '서리', en: 'Depositing rime fog' },
  51: { ko: '이슬비', en: 'Drizzle: Light' },
  53: { ko: '이슬비', en: 'Drizzle: Moderate' },
  55: { ko: '이슬비', en: 'Drizzle: Dense' },
  61: { ko: '비', en: 'Rain: Slight' },
  63: { ko: '비', en: 'Rain: Moderate' },
  65: { ko: '비', en: 'Rain: Heavy' },
  80: { ko: '소나기', en: 'Rain showers: Slight' },
  81: { ko: '소나기', en: 'Rain showers: Moderate' },
  82: { ko: '소나기', en: 'Rain showers: Violent' },
  95: { ko: '뇌우', en: 'Thunderstorm' },
}

const fetchWeather = async () => {
  isLoading.value = true
  error.value = null
  try {
    const lat = 37.46
    const lon = 126.44
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code`
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error('날씨 데이터를 가져오는 데 실패했습니다.')
    }
    weatherData.value = (await response.json()).current
  } catch (e) {
    error.value = e.message
    console.error(e)
  } finally {
    isLoading.value = false
  }
}

let weatherCheckInterval = null

// --- 라이프사이클훅 ---
onMounted(() => {
  // 1. 초기로드
  fetchWeather()

  // 2. 새벽 6시에 한번더 체크함
  weatherCheckInterval = setInterval(() => {
    const now = new Date()
    const hours = now.getHours()
    const minutes = now.getMinutes()

    if (hours === 6 && minutes === 0) {
      fetchWeather()
    }
  }, 60000) // 매 분 시간체크
})

onUnmounted(() => {
  // Clear the interval when the component is destroyed
  clearInterval(weatherCheckInterval)
})

// --- Computed Properties ---
const weatherInfo = computed(() => {
  if (!weatherData.value) {
    return {
      ko: '로딩 중...',
      en: 'Loading...',
      icon: '/images/weathers/cloudy.svg',
    }
  }
  const code = weatherData.value.weather_code
  const info = weatherCodeMap[code] || { ko: '알 수 없음', en: 'Unknown' }

  let icon = '/images/weathers/cloudy.svg'
  if (code === 0) {
    icon = '/images/weathers/clear.svg'
  } else if (code >= 1 && code <= 2) {
    icon = '/images/weathers/mostly_cloudy.png'
  } else if (code === 3) {
    icon = '/images/weathers/cloudy.svg'
  } else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    icon = '/images/weathers/cloudy_rain.svg'
  }

  return { ...info, icon }
})

const periodInfo = computed(() => {
  if (props.period === 'morning') {
    return { ko: '오전', en: 'Morning' }
  }
  return { ko: '오후', en: 'Afternoon' }
})
</script>

<template>
  <div class="forecast">
    <div id="amPm">
      <span>{{ periodInfo.ko }}·{{ periodInfo.en }}</span>
    </div>
    <div id="weather">
      <div v-if="isLoading" class="loading">Loading...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <template v-else-if="weatherData">
        <div id="weatherContents">
          <div>
            <img class="weather icon" :src="weatherInfo.icon" alt="" />
          </div>
          <div>
            {{ weatherInfo.ko }}<br />
            <small>{{ weatherInfo.en }}</small>
          </div>
        </div>
        <div id="tempContents">
          <div>
            <svg
              class="temp icon"
              xmlns="http://www.w3.org/2000/svg"
              width="43"
              height="43"
              viewBox="0 0 43 43"
              fill="none"
            >
              <path
                d="M21.5323 40.5755C18.8676 40.5755 16.5962 39.6365 14.7181 37.7583C12.8399 35.8802 11.9009 33.6088 11.9009 30.9441C11.9009 29.3389 12.2593 27.8327 12.9762 26.4256C13.6934 25.0181 14.7368 23.9238 16.1064 23.1427V7.47577C16.1064 5.96846 16.6339 4.68732 17.6889 3.63236C18.7441 2.57741 20.0253 2.04993 21.5323 2.04993C23.0393 2.04993 24.3204 2.57741 25.3757 3.63236C26.4306 4.68732 26.9581 5.96846 26.9581 7.47577V23.1427C28.3277 23.9238 29.3711 25.0181 30.0883 26.4256C30.8052 27.8327 31.1637 29.3389 31.1637 30.9441C31.1637 33.6088 30.2246 35.8802 28.3465 37.7583C26.4684 39.6365 24.197 40.5755 21.5323 40.5755ZM19.3171 19.5468H23.7475V17.2035H21.5323V15.309H23.7475V11.232H21.5323V9.3539H23.7475V7.47577C23.7475 6.84813 23.5348 6.32193 23.1094 5.89719C22.684 5.47277 22.157 5.26055 21.5284 5.26055C20.8995 5.26055 20.3738 5.47277 19.9513 5.89719C19.5285 6.32193 19.3171 6.84813 19.3171 7.47577V19.5468Z"
                fill="#ED6C60"
              />
            </svg>
            {{ Math.round(weatherData.temperature_2m) }}°C
          </div>
          <div>
            <svg
              class="humid icon"
              xmlns="http://www.w3.org/2000/svg"
              width="43"
              height="43"
              viewBox="0 0 43 43"
              fill="none"
            >
              <path
                d="M21.9289 33.9858C22.2791 33.9566 22.5782 33.818 22.8263 33.5699C23.0744 33.3218 23.1985 33.0226 23.1985 32.6724C23.1985 32.2638 23.0671 31.9355 22.8044 31.6874C22.5418 31.4393 22.2061 31.3298 21.7975 31.359C20.6009 31.4466 19.3313 31.1182 17.9887 30.374C16.6462 29.6298 15.7998 28.2799 15.4496 26.3244C15.3912 26.0034 15.238 25.7407 14.9899 25.5364C14.7418 25.3321 14.4572 25.23 14.1362 25.23C13.7276 25.23 13.3919 25.3832 13.1293 25.6896C12.8666 25.9961 12.779 26.3536 12.8666 26.7622C13.3628 29.4182 14.5302 31.3152 16.3689 32.4535C18.2076 33.5918 20.061 34.1025 21.9289 33.9858ZM21.4473 39.2393C17.4488 39.2393 14.1143 37.8675 11.4438 35.124C8.77325 32.3805 7.43799 28.9658 7.43799 24.8797C7.43799 21.9611 8.59813 18.7871 10.9184 15.3578C13.2387 11.9284 16.7483 8.21449 21.4473 4.216C26.1462 8.21449 29.6559 11.9284 31.9762 15.3578C34.2964 18.7871 35.4566 21.9611 35.4566 24.8797C35.4566 28.9658 34.1213 32.3805 31.4508 35.124C28.7803 37.8675 25.4458 39.2393 21.4473 39.2393Z"
                fill="#588EDF"
              />
            </svg>
            {{ weatherData.relative_humidity_2m }}%
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.forecast {
  display: flex;
  flex-direction: column;
  width: 24.75rem;
}
#amPm {
  display: flex;
  height: 5.8125rem;
  font-size: 2.8492rem;
  font-weight: 600;
  color: #fff;
  background-color: #37456c;
  text-align: center;
  justify-self: center;
  border-radius: 2.37438rem 2.37438rem 0 0;
}
#amPm > span {
  display: flex;
  width: 100%;
  text-align: center;
  justify-content: center;
  align-items: center;
}
#weatherContents {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}
#weatherContents > div {
  padding-top: 0.5rem;
  margin-left: 1rem;
  font-weight: 800;
  color: #37456c;
  font-family: 'Pretendard Variable';
  font-size: 2.27938rem;
  font-style: normal;
  font-weight: 800;
  line-height: normal;
  letter-spacing: -0.04556rem;
}
#tempContents {
  display: flex;
  flex-direction: row;
  width: 100%;
  margin-top: 16px;
}
#tempContents > div {
  display: flex;
  width: 50%;
  justify-content: center;
  align-items: center;
  font-size: 2.62675rem;
  font-weight: 700;
  color: #37456c;
}
#tempContents > div:first-child {
  display: flex;
  justify-content: end;
}
#tempContents > div:last-child {
  display: flex;
  justify-content: left;
  padding-left: 28px;
}
#weather {
  display: flex;
  flex-direction: column;
  height: 12.9375rem;
  width: 24.69331rem;
  justify-content: center;
  align-items: center;
  border-radius: 0 0 2.84925rem 2.84925rem;
  box-shadow: 0 0 30.392px 0 rgba(0, 0, 0, 0.1);
  background-color: #fff;
  gap: 0;
}
#weatherContents > div:first-child {
  width: 33%;
  display: flex;
  justify-content: end;
}
#weatherContents > div:last-child {
  width: 67%;
}
small {
  color: #37456c;
  font-family: 'Pretendard Variable';
  font-size: 1.70956rem;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.03419rem;
  opacity: 0.6;
}
.icon {
  width: 2.62675rem;
  height: 2.62675rem;

  padding: 0;
  margin: 0;
}
.weather {
  width: 5.69844rem;
  height: 5.31856rem;
  flex-shrink: 0;
}
.loading,
.error {
  color: #37456c;
  font-size: 1.5rem;
  text-align: center;
  padding: 2rem;
}
</style>
