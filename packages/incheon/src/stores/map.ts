import { DabeeoMap } from 'dabeeomaps'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

// 마커 데이터 인터페이스

/**
 * 지도 상태 및 마커 관리 Store
 * - 네이버 지도 인스턴스 관리
 * - 마커 및 인포윈도우 상태 관리
 * - 줌 레벨 및 중심 좌표 추적
 * - 탑승구 번호 관리
 */

export const useMapStore = defineStore('map', () => {
  const isMapReady = ref<boolean>(false)
  const mapInstance = ref<DabeeoMap | null>(null)
  const boardingGateNum = ref<number | null>(null)
  const center = ref<{ lat: number; lng: number }>({
    lat: 37.4484,
    lng: 126.451593,
  })
  const zoom = ref<number>(16)
  const minZoom = ref<number>(15)
  const maxZoom = ref<number>(20)
  const isElementVisible = ref<boolean>(false)
  const elementSettingOn = ref<boolean>(false)

  // Getters
  const isInitialized = computed<boolean>(() => {
    return mapInstance.value !== null && isMapReady.value
  })

  const currentZoomLevel = computed<number>(() => {
    return zoom.value
  })

  const isZoomedIn = computed<boolean>(() => {
    return zoom.value >= 18
  })

  const boardingGateNums = computed<number | null>(() => {
    return boardingGateNum.value
  })
  const isBoardingGate = computed<boolean>(() => {
    return boardingGateNum.value !== null
  })
  // Actions

  function setBoardingGatenum(newboardingNum: number) {
    boardingGateNum.value = newboardingNum
  }

  function resetMapState(): void {
    center.value = { lat: 37.4484, lng: 126.451593 }
    zoom.value = 16
    isElementVisible.value = false
    elementSettingOn.value = false
  }

  return {
    // State
    isMapReady,
    center,
    zoom,
    minZoom,
    maxZoom,
    // Getters
    isBoardingGate,
    isInitialized,
    currentZoomLevel,
    isZoomedIn,
    boardingGateNums,

    // Actions
    resetMapState,
    setBoardingGatenum,
  }
})
