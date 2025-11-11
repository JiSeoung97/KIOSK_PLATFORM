import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// 좌표 인터페이스
export interface Coordinate {
  lat: number
  lng: number
  acurracy?: number
}

// 경로 포인트 인터페이스
export interface RoutePoint {
  id: string
  position: Coordinate
  type: 'start' | 'waypoint' | 'end'
  name?: string
}

// 폴리라인 데이터 인터페이스
export interface PolylineData {
  id: string
  path: Coordinate[]
  color?: string
  strokeWeight?: number
  polyline?: naver.maps.Polyline | null
}

/**
 * 위치 및 경로 관리 Store
 * - 사용자 위치 관리
 * - 탑승 게이트 정보 관리
 * - 경로 및 폴리라인 관리
 */

export const useLocationStore = defineStore('location', () => {
  // State - 위치 정보
  const userPosition = ref<Coordinate | null>(null)
  const boardingGateNumber = ref<string | null>(null)
  const boardingGatePosition = ref<Coordinate | null>(null)

  // State - 경로 정보
  const currentRoute = ref<RoutePoint[]>([])
  const polylines = ref<PolylineData[]>([])
  const departurePolylines = ref<naver.maps.Polyline[]>([])
  const userPolyline = ref<naver.maps.Polyline | null>(null)
  const boardingPolyline = ref<naver.maps.Polyline | null>(null)
  // State - 기타
  const isRouteVisible = ref<boolean>(false)
  const selectedDestination = ref<string | null>(null)

  // Getters
  const hasUserPosition = computed<boolean>(() => {
    return userPosition.value !== null
  })

  const hasBoardingGate = computed<boolean>(() => {
    return boardingGateNumber.value !== null && boardingGatePosition.value !== null
  })

  const hasRoute = computed<boolean>(() => {
    return currentRoute.value.length > 0
  })

  const routeDistance = computed<number>(() => {
    if (currentRoute.value.length < 2) return 0

    let totalDistance = 0
    for (let i = 0; i < currentRoute.value.length - 1; i++) {
      const from = currentRoute.value[i].position
      const to = currentRoute.value[i + 1].position
      totalDistance += calculateDistance(from, to)
    }
    return totalDistance
  })

  // Actions - 위치 관리
  function updatePolyline(): void {
    if (userPosition.value && userPolyline.value) {
      const selectedMarker = userPolyline.value?.getPath()[0]
      const userLocation = new naver.maps.LatLng(userPosition.value?.lat, userPosition.value?.lng)
      userPolyline.value?.setPath([selectedMarker, userLocation])
    }
    if (userPosition.value && boardingPolyline.value) {
      const selectedMarker = boardingPolyline.value?.getPath()[0]
      const userLocation = new naver.maps.LatLng(userPosition.value?.lat, userPosition.value?.lng)
      boardingPolyline.value?.setPath([selectedMarker, userLocation])
    }
  }
  /**
   * 사용자 위치 설정
   */
  function setUserPosition(position: Coordinate): void {
    userPosition.value = position
  }

  /**
   * 탑승 게이트 정보 설정
   */
  function setBoardingGate(gateNumber: string, position: Coordinate): void {
    boardingGateNumber.value = gateNumber
    boardingGatePosition.value = position

    // sessionStorage에 저장
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('boardingGate', gateNumber)
    }
  }

  /**
   * sessionStorage에서 탑승 게이트 번호 불러오기
   */
  function loadBoardingGateFromStorage(): string | null {
    if (typeof sessionStorage !== 'undefined') {
      const savedGate = sessionStorage.getItem('boardingGate')
      if (savedGate) {
        boardingGateNumber.value = savedGate
        return savedGate
      }
    }
    return null
  }

  /**
   * 탑승 게이트 정보 초기화
   */
  function clearBoardingGate(): void {
    boardingGateNumber.value = null
    boardingGatePosition.value = null

    // sessionStorage에서 제거
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.removeItem('boardingGate')
    }
  }
  /**
   * user to departure 거리 계산
   */
  function departureDistance(marker: naver.maps.Marker): number {
    const departureCoordinate = { lat: marker.getPosition().lat(), lng: marker.getPosition().lng() }
    if (!userPosition.value) return 0
    return calculateDistance(userPosition.value, departureCoordinate)
  }
  /**
   * 두 좌표 간 거리 계산 (미터 단위)
   * Haversine formula 사용
   */
  function calculateDistance(from: Coordinate, to: Coordinate): number {
    const R = 6371e3 // 지구 반지름 (미터)
    const φ1 = (from.lat * Math.PI) / 180
    const φ2 = (to.lat * Math.PI) / 180
    const Δφ = ((to.lat - from.lat) * Math.PI) / 180
    const Δλ = ((to.lng - from.lng) * Math.PI) / 180

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

    return R * c
  }

  /**
   * 위치 상태 초기화
   */
  function resetLocationState(): void {
    userPosition.value = null
    clearBoardingGate()
    if (userPolyline.value) {
      userPolyline.value.setMap(null)
    }
    userPolyline.value = null
  }

  return {
    // State - 위치
    userPosition,
    boardingGateNumber,
    boardingGatePosition,
    departurePolylines,
    boardingPolyline,

    // State - 경로
    currentRoute,
    polylines,
    userPolyline,
    isRouteVisible,
    selectedDestination,

    // Getters
    hasUserPosition,
    hasBoardingGate,
    hasRoute,
    routeDistance,

    // Actions - 위치
    updatePolyline,
    setUserPosition,
    setBoardingGate,
    loadBoardingGateFromStorage,
    clearBoardingGate,

    // Utility
    calculateDistance,
    departureDistance,
    resetLocationState,
  }
})
