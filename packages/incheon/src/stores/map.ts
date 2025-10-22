import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

// 마커 데이터 인터페이스
export interface MarkerData {
  id: string
  position: { lat: number; lng: number }
  type: 'departure' | 'boarding' | 'element' | 'user'
  icon?: string
  title?: string
  marker?: naver.maps.Marker | null
}

// 인포윈도우 데이터 인터페이스
export interface InfoWindowData {
  id: string
  content: string
  position: { lat: number; lng: number }
  infoWindow?: naver.maps.InfoWindow | null
}

/**
 * 지도 상태 및 마커 관리 Store
 * - 네이버 지도 인스턴스 관리
 * - 마커 및 인포윈도우 상태 관리
 * - 줌 레벨 및 중심 좌표 추적
 * - 탑승구 번호 관리
 */

export const useMapStore = defineStore('map', () => {
  const mapInstance = ref<naver.maps.Map | null>(null)
  const isMapReady = ref<boolean>(false)

  const boardingGateNum = ref<number>()
  const center = ref<{ lat: number; lng: number }>({
    lat: 37.4484,
    lng: 126.451593,
  })
  const zoom = ref<number>(16)
  const minZoom = ref<number>(15)
  const maxZoom = ref<number>(20)

  const markers = ref<MarkerData[]>([])
  const boardingMarkers = ref<MarkerData[]>([])
  const elementMarkers = ref<MarkerData[]>([])
  const userMarker = ref<MarkerData | null>(null)
  const selectedMarker = ref<MarkerData | null>(null)

  const infoWindows = ref<InfoWindowData[]>([])
  const selectedInfoWindow = ref<InfoWindowData | null>(null)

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

  const allMarkers = computed<MarkerData[]>(() => {
    return [...markers.value, ...boardingMarkers.value, ...elementMarkers.value]
  })

  const visibleMarkers = computed<MarkerData[]>(() => {
    if (isZoomedIn.value) {
      return allMarkers.value
    }
    // 줌아웃 시 element 마커 숨김
    return [...markers.value, ...boardingMarkers.value]
  })

  // Actions
  function setMapInstance(map: naver.maps.Map): void {
    mapInstance.value = map
    isMapReady.value = true
  }

  function setBoardingGatenum(newboardingNum: number) {
    boardingGateNum.value = newboardingNum
  }
  function setCenter(newCenter: { lat: number; lng: number }): void {
    center.value = newCenter
    if (mapInstance.value) {
      mapInstance.value.setCenter(new naver.maps.LatLng(newCenter.lat, newCenter.lng))
    }
  }

  function setZoom(newZoom: number): void {
    zoom.value = newZoom
    if (mapInstance.value) {
      mapInstance.value.setZoom(newZoom)
    }
  }

  function addMarker(markerData: MarkerData): void {
    switch (markerData.type) {
      case 'departure':
        markers.value.push(markerData)
        break
      case 'boarding':
        boardingMarkers.value.push(markerData)
        break
      case 'element':
        elementMarkers.value.push(markerData)
        break
      case 'user':
        userMarker.value = markerData
        break
    }
  }

  function removeMarker(markerId: string): void {
    markers.value = markers.value.filter((m) => m.id !== markerId)
    boardingMarkers.value = boardingMarkers.value.filter((m) => m.id !== markerId)
    elementMarkers.value = elementMarkers.value.filter((m) => m.id !== markerId)

    if (userMarker.value?.id === markerId) {
      userMarker.value = null
    }
  }

  function clearAllMarkers(): void {
    // 네이버 지도에서 마커 제거
    allMarkers.value.forEach((markerData) => {
      if (markerData.marker) {
        markerData.marker.setMap(null)
      }
    })

    // State 초기화
    markers.value = []
    boardingMarkers.value = []
    elementMarkers.value = []
    userMarker.value = null
    selectedMarker.value = null
  }

  function clearMarkersByType(type: MarkerData['type']): void {
    switch (type) {
      case 'departure':
        markers.value.forEach((m) => m.marker?.setMap(null))
        markers.value = []
        break
      case 'boarding':
        boardingMarkers.value.forEach((m) => m.marker?.setMap(null))
        boardingMarkers.value = []
        break
      case 'element':
        elementMarkers.value.forEach((m) => m.marker?.setMap(null))
        elementMarkers.value = []
        break
      case 'user':
        userMarker.value?.marker?.setMap(null)
        userMarker.value = null
        break
    }
  }

  function setSelectedMarker(markerData: MarkerData | null): void {
    selectedMarker.value = markerData
  }

  function getMarkerById(markerId: string): MarkerData | undefined {
    return allMarkers.value.find((m) => m.id === markerId)
  }

  function addInfoWindow(infoWindowData: InfoWindowData): void {
    infoWindows.value.push(infoWindowData)
  }

  function removeInfoWindow(infoWindowId: string): void {
    const infoWindow = infoWindows.value.find((iw) => iw.id === infoWindowId)
    if (infoWindow?.infoWindow) {
      infoWindow.infoWindow.close()
    }
    infoWindows.value = infoWindows.value.filter((iw) => iw.id !== infoWindowId)
  }

  function closeAllInfoWindows(): void {
    infoWindows.value.forEach((iw) => {
      if (iw.infoWindow) {
        iw.infoWindow.close()
      }
    })
    selectedInfoWindow.value = null
  }

  function setSelectedInfoWindow(infoWindowData: InfoWindowData | null): void {
    selectedInfoWindow.value = infoWindowData
  }

  function setElementVisible(visible: boolean): void {
    isElementVisible.value = visible
  }

  function setElementSettingOn(on: boolean): void {
    elementSettingOn.value = on
  }

  function resetMapState(): void {
    clearAllMarkers()
    closeAllInfoWindows()
    center.value = { lat: 37.4484, lng: 126.451593 }
    zoom.value = 16
    selectedMarker.value = null
    selectedInfoWindow.value = null
    isElementVisible.value = false
    elementSettingOn.value = false
  }

  function destroyMap(): void {
    if (mapInstance.value) {
      // 모든 리소스 정리
      clearAllMarkers()
      closeAllInfoWindows()

      // 지도 인스턴스 제거
      mapInstance.value.destroy()
      mapInstance.value = null
      isMapReady.value = false
    }
  }

  return {
    // State
    mapInstance,
    isMapReady,
    center,
    zoom,
    minZoom,
    maxZoom,
    markers,
    boardingMarkers,
    elementMarkers,
    userMarker,
    selectedMarker,
    infoWindows,
    selectedInfoWindow,
    isElementVisible,
    elementSettingOn,
    boardingGateNum,

    // Getters
    isInitialized,
    currentZoomLevel,
    isZoomedIn,
    allMarkers,
    visibleMarkers,

    // Actions
    setMapInstance,
    setCenter,
    setZoom,
    addMarker,
    removeMarker,
    clearAllMarkers,
    clearMarkersByType,
    setSelectedMarker,
    getMarkerById,
    addInfoWindow,
    removeInfoWindow,
    closeAllInfoWindows,
    setSelectedInfoWindow,
    setElementVisible,
    setElementSettingOn,
    resetMapState,
    destroyMap,
    setBoardingGatenum,
  }
})
