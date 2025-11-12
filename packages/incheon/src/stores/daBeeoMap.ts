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
  const mapInstance = ref<DabeeoMap | null>(null)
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
      totalDistance: route.totalDistance,
      totalTime: route.totalTime,
      estimatedMinutes: Math.ceil(route.totalTime / 60),
      numberOfFloors: route.floorIdList.length,
      numberOfPoints: route.locations.length,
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

      if (!naviResponse || !naviResponse.recommendation) {
        throw new Error('경로를 찾을 수 없습니다')
      }

      // 경로 그리기 옵션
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

      // 경로를 지도에 그리기
      await mapInstance.value.routeSimulation.set(naviResponse.recommendation, naviOption)
      currentRoute.value = naviResponse

      const startName = startPOI.value.title || '출발지'
      const endName = endPOI.value.title || '도착지'
      const route = naviResponse.recommendation

      console.log('✅ 경로 그리기 성공')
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
  }
})
