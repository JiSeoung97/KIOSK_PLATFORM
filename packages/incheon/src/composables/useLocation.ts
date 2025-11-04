import { ref } from 'vue'

export interface location {
  lat: number
  lng: number
  accuracy: number
  attempt?: number
}

export function useLocation() {
  const userLocation = ref<location | null>(null)

  const watchId = ref<number | null>(null)

  const lastLocation = ref<location | null>(null)

  // GPS 예열 함수
  const warmUpGPS = async () => {
    for (let i = 0; i < 3; i++) {
      try {
        await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            timeout: 1000,
            maximumAge: 0,
            enableHighAccuracy: true,
          })
        })
      } catch (error) {
        console.log(`GPS 예열 ${i + 1}번째 실패`)
      }
    }
  }

  // 지속적 위치 추적 시작
  const startWatching = () => {
    if (watchId.value) return // 이미 추적 중

    watchId.value = navigator.geolocation.watchPosition(
      (position) => {
        lastLocation.value = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          attempt: 1,
        }
      },
      (error) => {
        console.error('위치 추적 중 오류:', error)
        stopWatching()
      }
    )
  }

  // 위치 추적 중단
  const stopWatching = () => {
    if (watchId.value) {
      navigator.geolocation.clearWatch(watchId.value)
      watchId.value = null
      lastLocation.value = null
    }
  }

  // 가중평균 계산
  const calculateWeightedAverage = (measurements: location[]) => {
    if (measurements.length === 0) return null

    if (measurements.length === 1) {
      console.log('단일 측정값 반환')
      return {
        ...measurements[0],
        method: 'single_measurement',
        measurementCount: 1,
      }
    }

    let totalWeight = 0
    let weightedLat = 0
    let weightedLng = 0
    const weights: number[] = []

    console.log('⚖️ 가중평균 계산 시작')

    measurements.forEach((measurement, index) => {
      // 정확도의 제곱의 역수를 가중치로 사용
      const weight = 1 / (measurement.accuracy * measurement.accuracy)

      weightedLat += measurement.lat * weight
      weightedLng += measurement.lng * weight
      totalWeight += weight

      weights.push(weight)

      console.log(`측정 ${index + 1}: 정확도 ${measurement.accuracy}m, 가중치 ${weight.toFixed(6)}`)
    })

    const result = {
      lat: weightedLat / totalWeight,
      lng: weightedLng / totalWeight,
      accuracy: estimateAccuracy(measurements, totalWeight),
    }

    console.log(`🎯 가중평균 결과: (${result.lat.toFixed(6)}, ${result.lng.toFixed(6)})`)

    return result
  }

  // 가중평균 정확도 추정
  const estimateAccuracy = (measurements: location[], totalWeight: number) => {
    // 가중 조화 평균
    const weightedHarmonicMean = Math.sqrt(1 / totalWeight)

    // 측정값들의 분산 고려
    const avgLat = measurements.reduce((sum, m) => sum + m.lat, 0) / measurements.length
    const avgLng = measurements.reduce((sum, m) => sum + m.lng, 0) / measurements.length

    // 위경도를 미터로 변환
    const lat2meter = 111320
    const lng2meter = 111320 * Math.cos((avgLat * Math.PI) / 180)

    let variance = 0
    measurements.forEach((m) => {
      const dx = (m.lng - avgLng) * lng2meter
      const dy = (m.lat - avgLat) * lat2meter
      variance += dx * dx + dy * dy
    })

    const standardDeviation = Math.sqrt(variance / measurements.length)

    // 보수적인 값 선택 (최소 3m)
    return Math.max(weightedHarmonicMean, standardDeviation, 3)
  }

  const getCurrentPosition = async (): Promise<location | null> => {
    const measurements: location[] = []

    // lastLocation이 있으면 활용
    if (lastLocation.value && watchId.value) {
      measurements.push({
        ...lastLocation.value,
        attempt: 0, // 기존 추적 데이터
      })
      console.log('📍 lastLocation 활용 (추가 측정 2번만 실행)')
    }

    // 추가 측정 횟수 결정
    const additionalMeasurements = measurements.length > 0 ? 2 : 3

    // 추가 측정 실행
    const promises = Array.from({ length: additionalMeasurements }, (_, i) => {
      return new Promise<location>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            resolve({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
              accuracy: position.coords.accuracy,
              attempt: i + 1,
            })
          },
          reject,
          {
            timeout: 5000,
            maximumAge: 0,
            enableHighAccuracy: true,
          }
        )
      })
    })

    const results = await Promise.allSettled(promises)

    const newMeasurements = results
      .filter((result) => result.status === 'fulfilled')
      .map((result) => (result as PromiseFulfilledResult<location>).value)

    // 기존 measurements와 새로운 측정값 합치기
    measurements.push(...newMeasurements)

    console.log(
      `GPS 측정: ${additionalMeasurements}번 중 ${newMeasurements.length}번 성공 (총 ${measurements.length}개)`
    )

    if (measurements.length === 0) {
      console.error('모든 GPS 측정 실패')
      return null
    }

    //  가중평균 계산
    const result = calculateWeightedAverage(measurements)
    if (result) {
      userLocation.value = {
        lat: result.lat,
        lng: result.lng,
        accuracy: result.accuracy,
      }
    }
    console.log('가중평균 계산 이후 현위치 : ', result)
    return userLocation.value
  }

  return {
    userLocation,
    warmUpGPS,
    startWatching,
    stopWatching,
    getCurrentPosition,
  }
}
