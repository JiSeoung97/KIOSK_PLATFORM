import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

// 마커 데이터 인터페이스
export interface MarkerData {
  position: { lat: number; lng: number }
  title: 'departure' | 'boarding' | 'element' | 'user' | 'zoomOut'
  icon?: string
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
  const mapListener = ref<naver.maps.MapEventListener[]>([])
  const isMapReady = ref<boolean>(false)

  const boardingGateNum = ref<number | null>(null)
  const center = ref<{ lat: number; lng: number }>({
    lat: 37.4484,
    lng: 126.451593,
  })
  const zoom = ref<number>(16)
  const minZoom = ref<number>(15)
  const maxZoom = ref<number>(20)

  const markerDatas = ref<MarkerData[]>([])
  const markers = ref<naver.maps.Marker[]>([])
  const departures = ref<naver.maps.Marker[]>([])
  const boardingMarker = ref<naver.maps.Marker | null>(null)
  const elementMarkers = ref<naver.maps.Marker[]>([])
  const zoomOutMarkers = ref<naver.maps.Marker[]>([])
  const userMarker = ref<naver.maps.Marker | null>(null)
  const selectedMarker = ref<naver.maps.Marker | null>(null)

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

  const allMarkers = computed<naver.maps.Marker[]>(() => {
    if (boardingMarker.value) {
      return [...markers.value, boardingMarker.value, ...elementMarkers.value]
    }
    return [...markers.value, ...elementMarkers.value]
  })
  const boardingGateNums = computed<number | null>(() => {
    return boardingGateNum.value
  })
  const isBoardingGate = computed<boolean>(() => {
    return boardingGateNum.value !== null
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

  function addMarker(marker: naver.maps.Marker): void {
    switch (marker.getTitle()) {
      case 'departure':
        departures.value.push(marker)
        break
      case 'boarding':
        boardingMarker.value = marker
        break
      case 'element':
        elementMarkers.value.push(marker)
        break
      case 'zoomOut':
        zoomOutMarkers.value.push(marker)
        break
      case 'user':
        userMarker.value = marker
        break
    }
    markers.value.push(marker)
  }

  function clearAllMarkers(): void {
    // 네이버 지도에서 마커 제거
    allMarkers.value.forEach((markerData) => {
      if (markerData) {
        markerData.setMap(null)
      }
    })

    // State 초기화
    markers.value = []
    departures.value = []
    boardingMarker.value = null
    elementMarkers.value = []
    zoomOutMarkers.value = []
    selectedMarker.value = null
  }

  function hideMarkerByZoomLv(): void {
    console.log('zoom_change')
    // 한 번에 처리
    if (zoom.value > 18) {
      elementMarkers.value.forEach((marker) => {
        marker.setMap(mapInstance.value)
      })
      departures.value.forEach((marker) => {
        marker.setMap(mapInstance.value)
      })
      zoomOutMarkers.value.forEach((marker) => {
        marker.setMap(null)
      })
    } else {
      elementMarkers.value.forEach((marker) => {
        marker.setMap(null)
      })
      departures.value.forEach((marker) => {
        marker.setMap(null)
      })
      zoomOutMarkers.value.forEach((marker) => {
        marker.setMap(mapInstance.value)
      })
    }
  }
  function clearAllMapListener(): void {
    mapListener.value.forEach((listener) => {
      naver.maps.Event.removeListener(listener)
    })
  }
  function setSelectedMarker(markerData: naver.maps.Marker | null): void {
    selectedMarker.value = markerData
  }

  function getMarkerBytitle(markerTitle: string): naver.maps.Marker | undefined {
    return allMarkers.value.find((m) => m.getTitle() === markerTitle)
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
    boardingMarker,
    elementMarkers,
    userMarker,
    selectedMarker,
    infoWindows,
    selectedInfoWindow,
    isElementVisible,
    elementSettingOn,
    boardingGateNum,
    markerDatas,
    zoomOutMarkers,
    departures,
    isBoardingGate,
    mapListener,

    // Getters
    isInitialized,
    currentZoomLevel,
    isZoomedIn,
    allMarkers,
    boardingGateNums,

    // Actions
    setMapInstance,
    setCenter,
    setZoom,
    addMarker,
    clearAllMapListener,
    clearAllMarkers,
    setSelectedMarker,
    getMarkerBytitle,
    addInfoWindow,
    removeInfoWindow,
    closeAllInfoWindows,
    setSelectedInfoWindow,
    setElementVisible,
    setElementSettingOn,
    resetMapState,
    destroyMap,
    setBoardingGatenum,
    hideMarkerByZoomLv,
  }
})
