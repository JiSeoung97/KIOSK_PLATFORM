
// packages/incheon/src/composables/useWeather.js

import { ref, onMounted } from 'vue'

// 8시간 캐시 유지
const CACHE_DURATION = 8 * 60 * 60 * 1000

export function useWeather() {
  const weather = ref(null)
  const isLoading = ref(true)
  const error = ref(null)

  const fetchWeather = async () => {
    const cachedData = localStorage.getItem('weather_data')
    const lastFetch = localStorage.getItem('weather_last_fetch')

    if (cachedData && lastFetch) {
      const timeDiff = Date.now() - parseInt(lastFetch, 10)
      if (timeDiff < CACHE_DURATION) {
        weather.value = JSON.parse(cachedData)
        isLoading.value = false
        return
      }
    }

    // 인천공항 좌표
    const lat = 37.46
    const lon = 126.44
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m&timezone=Asia/Seoul`

    try {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error('날씨 정보를 가져올 수 없습니다.')
      }
      const data = await response.json()

      const newWeather = {
        temperature: `${Math.round(data.current.temperature_2m)}°C`,
        humidity: `${data.current.relative_humidity_2m}%`,
        location: 'Korea', // 고정값
      }

      weather.value = newWeather
      localStorage.setItem('weather_data', JSON.stringify(newWeather))
      localStorage.setItem('weather_last_fetch', Date.now().toString())
    } catch (e) {
      error.value = e.message
      console.error(e)
      // 에러 발생 시 캐시된 데이터라도 사용
      if (cachedData) {
        weather.value = JSON.parse(cachedData)
      }
    } finally {
      isLoading.value = false
    }
  }

  onMounted(fetchWeather)

  return { weather, isLoading, error, fetchWeather }
}
