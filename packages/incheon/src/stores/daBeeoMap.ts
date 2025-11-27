import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { DabeeoMap } from 'dabeeomaps'
import type { IPoi } from 'dabeeomaps/dist/src/model/map/IPoi'
import type { INavigationResponseData } from 'dabeeomaps/dist/src/model/map/INavigationResponse'
import { TRANSPORTATION_REQUEST_TYPE } from 'dabeeomaps'

export const useDabeeoStore = defineStore('dabeeo', () => {
  // ========================================
  // State
  // ========================================

  // Map 인스턴스 (useDabeeoMap에서 설정)
  const mapInstance = ref<any>(null)
  const mapData = ref<any>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const statusMessage = ref('')

  // POI 관리
  const selectedPOI = ref<IPoi | null>(null)
  const startPOI = ref<IPoi | null>(null)
  const endPOI = ref<IPoi | null>(null)
  const poiList = ref<IPoi[]>([])
  const poiSearchQuery = ref('')
  const filteredPOIs = ref<IPoi[]>([])
  const showPOIList = ref(false)

  // 마커 관리
  const startMarkerId = ref<string | null>(null)
  const endMarkerId = ref<string | null>(null)
  const markerIds = ref<string[]>([])

  // 경로 관리
  const currentRoute = ref<INavigationResponseData | null>(null)
  const isAnimating = ref(false)

  // Poi검색 관리
  const selectedBtn = ref<'search' | 'direction' | null>(null)

  // ========================================
  // Getters
  // ========================================

  const hasRoute = computed(() => currentRoute.value !== null)
  const hasStartPOI = computed(() => startPOI.value !== null)
  const hasEndPOI = computed(() => endPOI.value !== null)
  const canFindRoute = computed(() => hasStartPOI.value && hasEndPOI.value)

  const routeInfo = computed(() => {
    if (!currentRoute.value?.recommendation) return null

    const route = currentRoute.value.recommendation
    return {
      totalDistance: Math.round(route.totalDistance / 100),
      totalTime: Math.round(route.totalTime / 1000),
      estimatedMinutes: Math.ceil(route.totalTime / 1000 / 60),
      locations: route.locations,
    }
  })

  // ========================================
  // Actions - Map 설정
  // ========================================

  /**
   * Map 인스턴스 설정 (useDabeeoMap에서 호출)
   */
  function setMapInstance(instance: DabeeoMap, data: any) {
    mapInstance.value = instance
    mapData.value = data
  }

  /**
   * Map 인스턴스 초기화
   */
  function clearMapInstance() {
    mapInstance.value = null
    mapData.value = null
  }

  /**
   * GPS 좌표를 맵 x, y 좌표로 변환
   */
  function convertGPSToMapCoords(lat: number, lng: number): { x: number; y: number } | null {
    if (!mapData.value) {
      console.error('❌ mapData가 없습니다')
      return null
    }

    const mapInfo = mapData.value.dataMapInfo?.getMapInfo()
    if (!mapInfo || !mapInfo.buildings || mapInfo.buildings.length === 0) {
      console.error('❌ buildings 정보가 없습니다')
      return null
    }

    // 첫 번째 building의 GPS 좌표 사용
    const building = mapInfo.buildings[0]

    // GPS 좌표 확인
    if (
      !building.geoLatitudeBottomLeft ||
      !building.geoLongitudeBottomLeft ||
      !building.geoLatitudeTopRight ||
      !building.geoLongitudeTopRight
    ) {
      console.error('❌ building에 GPS 좌표 정보가 없습니다')
      return null
    }

    // 맵의 GPS 좌표 범위 (간단한 방법: Bottom과 Top의 평균 사용)
    const latBottom = (building.geoLatitudeBottomLeft + building.geoLatitudeBottomRight) / 2
    const latTop = (building.geoLatitudeTopLeft + building.geoLatitudeTopRight) / 2
    const lngLeft = (building.geoLongitudeBottomLeft + building.geoLongitudeTopLeft) / 2
    const lngRight = (building.geoLongitudeBottomRight + building.geoLongitudeTopRight) / 2

    // GPS 좌표가 맵 범위 내에 있는지 확인
    if (lat < latBottom || lat > latTop || lng < lngLeft || lng > lngRight) {
      console.warn('⚠️ GPS 좌표가 맵 범위를 벗어났습니다')
      console.warn('현재 GPS:', { lat, lng })
      console.warn('맵 범위:', {
        lat: `${latBottom.toFixed(6)} ~ ${latTop.toFixed(6)}`,
        lng: `${lngLeft.toFixed(6)} ~ ${lngRight.toFixed(6)}`,
      })
      // 범위 밖이어도 계산은 진행 (근처에 있을 수 있음)
    }

    // 위도/경도를 0-1 사이의 비율로 변환
    const latRatio = (lat - latBottom) / (latTop - latBottom)
    const lngRatio = (lng - lngLeft) / (lngRight - lngLeft)

    // 맵 크기 가져오기
    const mapSize = mapInfo.size
    if (!mapSize || !mapSize.width || !mapSize.height) {
      console.error('❌ 맵 크기 정보가 없습니다')
      return null
    }

    // x, y 좌표 계산
    // 경도(longitude)가 x축, 위도(latitude)가 y축
    // y축은 위에서 아래로 증가하므로 (1 - latRatio)
    const x = lngRatio * mapSize.width
    const y = (1 - latRatio) * mapSize.height

    // 좌표 범위 검증
    if (x < 0 || x > mapSize.width || y < 0 || y > mapSize.height) {
      console.warn('⚠️ 계산된 좌표가 맵 범위를 벗어났습니다:', { x, y })

      // 맵 범위 내로 보정 (clamp)
      const clampedX = Math.max(0, Math.min(x, mapSize.width))
      const clampedY = Math.max(0, Math.min(y, mapSize.height))

      console.log('📌 보정된 좌표:', { x: clampedX, y: clampedY })

      return { x: clampedX, y: clampedY }
    }

    return { x, y }
  }

  /**
   * 사용자 위치 불러오기 (브라우저 GPS 사용)
   */
  async function getCurrentLocation(): Promise<{ x: number; y: number; floorId?: string } | null> {
    if (!mapData.value) {
      console.error('❌ mapData가 없습니다')
      return null
    }

    try {
      // 1. 브라우저 GPS 권한 확인 및 좌표 받기
      if (!navigator.geolocation) {
        console.error('❌ 브라우저가 Geolocation을 지원하지 않습니다')
        return null
      }

      const gpsCoords = await new Promise<{ lat: number; lng: number }>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            resolve({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            })
          },
          (error) => {
            reject(error)
          },
          {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0,
          }
        )
      })

      // 2. GPS 좌표를 맵 x, y 좌표로 변환
      const mapCoords = convertGPSToMapCoords(gpsCoords.lat, gpsCoords.lng)

      if (!mapCoords) {
        console.error('❌ GPS 좌표를 맵 좌표로 변환할 수 없습니다')
        return null
      }

      // 3. 현재 층 ID 가져오기
      const floors = mapData.value.dataFloor?.getFloors() || []
      const defaultFloor = floors.find((f: any) => f.defaultYn === true)
      const floorId = defaultFloor?.id || floors[0]?.id

      console.log('✅ 맵 좌표:', mapCoords, 'floorId:', floorId)

      return {
        x: mapCoords.x,
        y: mapCoords.y,
      }
    } catch (error: any) {
      console.error('❌ GPS 좌표 가져오기 실패:', error.message)
      return null
    }
  }

  /**
   * 현재 위치를 출발지로 설정
   */
  async function setCurrentLocationAsStart(): Promise<boolean> {
    try {
      const currentPos = await getCurrentLocation()
      if (currentPos) {
        // 현재 층 ID 가져오기
        let floorId = currentPos.floorId

        if (!floorId && mapData.value) {
          const floors = mapData.value.dataFloor?.getFloors() || []
          const defaultFloor = floors.find((f: any) => f.defaultYn === true)
          floorId = defaultFloor?.id || floors[0]?.id
        }

        // 현재 위치를 POI 형태로 변환
        const currentLocationPOI = {
          id: 'current-location',
          title: '현재 위치',
          position: {
            x: currentPos.x,
            y: currentPos.y,
          },
          floorId: floorId,
          poiCode: 'current',
          categoryCode: '',
          isPoiVisible: true,
        } as unknown as IPoi

        // Store에 저장
        startPOI.value = currentLocationPOI
        statusMessage.value = '✅ 현재 위치를 출발지로 설정'

        return true
      } else {
        console.log('⚠️ 현재 위치를 가져올 수 없습니다')
        statusMessage.value = '⚠️ 현재 위치를 가져올 수 없습니다'
        return false
      }
    } catch (error: any) {
      console.error('❌ 현재 위치 설정 실패:', error)
      error.value = '현재 위치 설정 실패'
      return false
    }
  }

  async function autoSetStartLocation(): Promise<boolean> {
    // 1. startPOI 확인
    if (startPOI.value) {
      return true
    }

    // 2. 현재 위치 시도
    const currentLocationSet = await setCurrentLocationAsStart()
    if (currentLocationSet) {
      return true
    }

    // 3. 둘 다 실패
    console.log('⚠️ 출발지 자동 설정 실패')
    statusMessage.value = '⚠️ 출발지를 직접 선택해주세요'
    return false
  }
  // ========================================
  // Actions - POI 관리
  // ========================================

  /**
   * POI 목록 로드
   */
  function loadPOIList() {
    if (!mapData.value) {
      console.error('❌ mapData가 없습니다')
      return
    }

    try {
      const pois = mapData.value.dataPoi?.getPois() || []
      poiList.value = pois
      console.log(`✅ POI 목록 로드 완료: ${pois.length}개`)
    } catch (err: any) {
      console.error('❌ POI 목록 로드 실패:', err)
      error.value = err.message
    }
  }

  /**
   * POI 검색
   */
  function searchPOI() {
    if (!poiSearchQuery.value) {
      filteredPOIs.value = []
      showPOIList.value = false
      return
    }

    const query = poiSearchQuery.value.toLowerCase()
    filteredPOIs.value = poiList.value
      .filter((poi: IPoi) => {
        const title = poi.title?.toLowerCase() || ''
        return title.includes(query)
      })
      .slice(0, 10) // 최대 10개

    showPOIList.value = filteredPOIs.value.length > 0
    console.log(`🔍 검색 결과: ${filteredPOIs.value.length}개`)
  }

  /**
   * POI 선택
   */
  function selectPOI(poi: IPoi) {
    console.log('🎯 POI 선택됨:', poi)
    selectedPOI.value = poi
    poiSearchQuery.value = ''
    showPOIList.value = false
    statusMessage.value = `🎯 POI 선택됨: ${poi.title || 'Unknown'}`
  }

  /**
   * POI 클릭 핸들러 (지도 poi-click 이벤트용)
   */
  function handlePOIClick(poiData: any) {
    console.log('🔍 handlePOIClick 호출됨:', poiData)

    // 다비오맵스는 POI 데이터를 배열로 전달함
    const poi = Array.isArray(poiData) ? poiData[0] : poiData

    if (!poi) {
      console.log('❌ POI 데이터 없음')
      return
    }

    // titleByLanguages에서 한글 제목 추출
    let koTitle = poi.title // 기본값
    if (poi.titleByLanguages && Array.isArray(poi.titleByLanguages)) {
      const koLang = poi.titleByLanguages.find((lang: any) => lang.lang === 'ko')
      if (koLang && koLang.text) {
        koTitle = koLang.text
      }
    }

    // POI 객체에 한글 제목 추가
    const poiWithKoTitle = {
      ...poi,
      title: koTitle,
    }

    console.log('✅ POI 선택:', poiWithKoTitle.title)
    selectPOI(poiWithKoTitle)
  }

  /**
   * POI 선택 해제
   */
  function deselectPOI() {
    selectedPOI.value = null
  }

  // ========================================
  // Actions - 마커 관리
  // ========================================

  /**
   * 출발지 설정
   */
  async function setStartLocation() {
    if (!selectedPOI.value) {
      error.value = 'POI를 먼저 선택해주세요'
      return
    }

    if (!mapInstance.value) {
      error.value = '지도가 초기화되지 않았습니다'
      return
    }

    startPOI.value = selectedPOI.value

    // 기존 출발지 마커 삭제
    if (startMarkerId.value) {
      mapInstance.value.markers.clear(startMarkerId.value)
    }

    // 출발지 마커 추가
    try {
      const markerId = await mapInstance.value.markers.set({
        marker: [
          {
            x: selectedPOI.value.position.x,
            y: selectedPOI.value.position.y,
            iconOption: {
              iconUrl: 'https://assets.dabeeomaps.com/image/marker_blue.png',
              width: 80,
              height: 80,
            },
            textOption: {
              text: '출발',
              fontSize: 16,
              color: '#056CFE',
            },
          },
        ],
      })

      startMarkerId.value = markerId[0]
      statusMessage.value = `✅ 출발지 설정: ${startPOI.value.title || 'Unknown'}`
      console.log('✅ 출발지 설정:', startPOI.value)

      // POI 선택 해제
      deselectPOI()

      // 도착지도 있으면 자동 경로 찾기
      if (endPOI.value) {
        await findRoute()
      }
    } catch (err: any) {
      console.error('❌ 출발지 마커 추가 실패:', err)
      error.value = `출발지 설정 실패: ${err.message}`
    }
  }

  /**
   * 도착지 설정
   */
  async function setEndLocation() {
    if (!selectedPOI.value) {
      error.value = 'POI를 먼저 선택해주세요'
      return
    }

    if (!mapInstance.value) {
      error.value = '지도가 초기화되지 않았습니다'
      return
    }

    endPOI.value = selectedPOI.value

    // 기존 도착지 마커 삭제
    if (endMarkerId.value) {
      mapInstance.value.markers.clear(endMarkerId.value)
    }

    // 도착지 마커 추가
    try {
      const markerId = await mapInstance.value.markers.set({
        marker: [
          {
            x: selectedPOI.value.position.x,
            y: selectedPOI.value.position.y,
            iconOption: {
              iconUrl: 'https://assets.dabeeomaps.com/image/marker_red.png',
              width: 80,
              height: 80,
            },
            textOption: {
              text: '도착',
              fontSize: 16,
              color: '#FF0000',
            },
          },
        ],
      })

      endMarkerId.value = markerId[0]
      statusMessage.value = `✅ 도착지 설정: ${endPOI.value.title || 'Unknown'}`
      console.log('✅ 도착지 설정:', endPOI.value)

      // POI 선택 해제
      deselectPOI()

      // 출발지도 있으면 자동 경로 찾기
      if (startPOI.value) {
        await findRoute()
      }
    } catch (err: any) {
      console.error('❌ 도착지 마커 추가 실패:', err)
      error.value = `도착지 설정 실패: ${err.message}`
    }
  }

  /**
   * 출발지/도착지 초기화
   */
  function clearLocations() {
    if (mapInstance.value) {
      if (startMarkerId.value) {
        mapInstance.value.markers.clear(startMarkerId.value)
      }
      if (endMarkerId.value) {
        mapInstance.value.markers.clear(endMarkerId.value)
      }
    }

    startPOI.value = null
    endPOI.value = null
    startMarkerId.value = null
    endMarkerId.value = null
    statusMessage.value = '출발지/도착지 초기화'
  }

  // ========================================
  // Actions - 경로 찾기
  // ========================================

  /**
   * 경로 찾기
   */
  async function findRoute() {
    if (!mapInstance.value || !mapData.value) {
      error.value = '지도가 초기화되지 않았습니다'
      return
    }

    if (!startPOI.value || !endPOI.value) {
      error.value = '출발지와 도착지를 모두 설정해주세요'
      return
    }

    try {
      isLoading.value = true
      statusMessage.value = '🔍 경로 탐색 중...'

      // 현재 층 ID 가져오기
      const floors = mapData.value.dataFloor?.getFloors() || []
      const defaultFloor = floors.find((f: any) => f.defaultYn === true)
      const floorId = defaultFloor?.id || floors[0]?.id

      if (!floorId) {
        throw new Error('층 정보를 찾을 수 없습니다')
      }

      // 경로 찾기 요청
      const routeOption = {
        origin: {
          position: {
            x: startPOI.value.position.x,
            y: startPOI.value.position.y,
          },
          floorId: floorId,
        },
        destination: {
          position: {
            x: endPOI.value.position.x,
            y: endPOI.value.position.y,
          },
          floorId: floorId,
        },
        type: [TRANSPORTATION_REQUEST_TYPE.RECOMMENDATION],
      }

      console.log('📊 경로 요청:', routeOption)

      const naviResponse = await mapData.value.getRoute(routeOption)
      console.log('✅ 경로 응답:', naviResponse)
      currentRoute.value = naviResponse
      console.log(naviResponse)
      if (!naviResponse || !naviResponse.recommendation) {
        throw new Error('경로를 찾을 수 없습니다')
      }

      //경로 그리기 옵션
      const naviOption = {
        origin: {
          markerOptions: {
            width: 30,
            height: 30,
            visibleIcon: true,
          },
        },
        destination: {
          markerOptions: {
            width: 30,
            height: 30,
            visibleIcon: true,
          },
          lineOptions: {
            lineColor: '#056CFE',
            solidLineEnabled: true,
            solidLineWidth: 20,
          },
        },
        defaultLineOption: {
          lineColor: '#056CFE',
          solidLineEnabled: true,
          solidLineWidth: 10,
        },
      }

      // // 경로를 지도에 그리기
      await mapInstance.value.routeSimulation.set(naviResponse.recommendation, naviOption)

      const startName = startPOI.value.title || '출발지'
      const endName = endPOI.value.title || '도착지'
      const route = naviResponse.recommendation

      // console.log('✅ 경로 그리기 성공')
      statusMessage.value = `✅ 경로 찾기 성공! ${startName} → ${endName} (${route.totalDistance}m, ${Math.ceil(route.totalTime / 60)}분)`
    } catch (err: any) {
      console.error('❌ 경로 찾기 실패:', err)
      error.value = `경로 찾기 실패: ${err.message}`
      statusMessage.value = `❌ 경로 찾기 실패: ${err.message}`
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 경로 삭제
   */
  function clearRoute() {
    if (!mapInstance.value) {
      error.value = '지도가 초기화되지 않았습니다'
      return
    }

    if (!currentRoute.value) {
      statusMessage.value = '삭제할 경로가 없습니다'
      return
    }

    try {
      // 애니메이션 실행 중이면 먼저 정지
      if (isAnimating.value) {
        stopAnimation()
      }

      mapInstance.value.routeSimulation.clear()
      currentRoute.value = null
      statusMessage.value = '✅ 경로 삭제 완료'
      console.log('✅ 경로 삭제 완료')
    } catch (err: any) {
      console.error('❌ 경로 삭제 실패:', err)
      error.value = `경로 삭제 실패: ${err.message}`
    }
  }

  // ========================================
  // Actions - 애니메이션
  // ========================================

  /**
   * 모의주행 시작
   */
  function startAnimation() {
    if (!mapInstance.value || !currentRoute.value) {
      error.value = '경로를 먼저 설정해주세요'
      return
    }

    try {
      const animOption = {
        zoom: 19,
        speedRate: 50,
        changeFloorDelay: 1000,
        removeIcon: true,
        destOption: {
          activeDest: true,
          color: '#ff0000',
          opacity: 0.5,
          isAnimate: true,
          duration: 1000,
          isRepeat: true,
          isYoyo: true,
        },
      }
      mapInstance.value.routeSimulation.start(animOption)
      isAnimating.value = true
      statusMessage.value = '▶️ 모의주행 시작'
      console.log('▶️ 모의주행 시작')
    } catch (err: any) {
      console.error('❌ 모의주행 시작 실패:', err)
      error.value = `모의주행 시작 실패: ${err.message}`
    }
  }

  /**
   * 모의주행 정지
   */
  function stopAnimation() {
    if (!mapInstance.value) {
      return
    }

    try {
      mapInstance.value.routeSimulation.stop()
      isAnimating.value = false
      statusMessage.value = '⏸️ 모의주행 정지'
      console.log('⏸️ 모의주행 정지')
    } catch (err: any) {
      console.error('❌ 모의주행 정지 실패:', err)
      error.value = `모의주행 정지 실패: ${err.message}`
    }
  }

  // ========================================
  // Actions - 전체 초기화
  // ========================================

  /**
   * 전체 상태 초기화
   */
  function reset() {
    clearRoute()
    clearLocations()
    deselectPOI()

    poiList.value = []
    filteredPOIs.value = []
    poiSearchQuery.value = ''
    showPOIList.value = false
    markerIds.value = []
    error.value = null
    statusMessage.value = ''
  }

  return {
    // State
    mapInstance,
    mapData,
    isLoading,
    error,
    statusMessage,
    selectedPOI,
    startPOI,
    endPOI,
    poiList,
    poiSearchQuery,
    filteredPOIs,
    showPOIList,
    startMarkerId,
    endMarkerId,
    markerIds,
    currentRoute,
    isAnimating,
    selectedBtn,

    // Getters
    hasRoute,
    hasStartPOI,
    hasEndPOI,
    canFindRoute,
    routeInfo,

    // Actions
    setMapInstance,
    clearMapInstance,
    loadPOIList,
    searchPOI,
    selectPOI,
    handlePOIClick,
    deselectPOI,
    setStartLocation,
    setEndLocation,
    clearLocations,
    findRoute,
    clearRoute,
    startAnimation,
    stopAnimation,
    reset,
    getCurrentLocation,
    autoSetStartLocation,
  }
})
