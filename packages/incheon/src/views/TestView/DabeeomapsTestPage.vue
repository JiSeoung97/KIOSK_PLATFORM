<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Maps } from 'dabeeomaps'

// 제공받은 인증 정보
const CLIENT_ID = 'dav4q_ouQl1b2iWn2jBAQ3'
const CLIENT_SECRET = 'be1ad0a0f9140db4d20c7a082d401013'

const mapContainer = ref<HTMLElement | null>(null)
const dabeeoMaps = ref<any>(null)
const mapInstance = ref<any>(null)
const mapData = ref<any>(null)
const isLoading = ref(true)
const error = ref<string | null>(null)
const statusMessage = ref('초기화 중...')

// 마커 관리
const markerIds = ref<string[]>([])
const markerX = ref<number>(2000)
const markerY = ref<number>(1000)

// 길찾기 관리 - Studio 스타일
const selectedPOI = ref<any>(null) // 현재 선택된 POI
const startPOI = ref<any>(null) // 출발지 POI
const endPOI = ref<any>(null) // 도착지 POI
const currentRoute = ref<any>(null) // 현재 경로 정보
const startMarkerId = ref<string | null>(null) // 출발지 마커 ID
const endMarkerId = ref<string | null>(null) // 도착지 마커 ID
const poiList = ref<any[]>([]) // POI 목록
const poiSearchQuery = ref<string>('') // POI 검색어
const filteredPOIs = ref<any[]>([]) // 필터링된 POI 목록
const showPOIList = ref<boolean>(false) // POI 목록 표시 여부
const isAnimating = ref<boolean>(false) // 모의주행 애니메이션 실행 중 여부

// 지도 정보
const mapInfo = ref<string>('지도 로딩 후 표시됩니다')

/**
 * 다비오맵스 초기화
 */
const init = async () => {
  try {
    isLoading.value = true
    error.value = null
    statusMessage.value = '다비오맵스 라이브러리 로드 중...'

    // Maps 객체 생성
    dabeeoMaps.value = new Maps()
    console.log('✅ Maps 객체 생성 완료')

    // 지도 데이터 가져오기
    statusMessage.value = '인천공항 3층 지도 데이터 로딩 중...'
    mapData.value = await dabeeoMaps.value.getMapData({
      clientId: CLIENT_ID,
      clientSecret: CLIENT_SECRET,
      serverType: 'SERVER_STUDIO4',
    })
    console.log('✅ 지도 데이터 로드 완료')
    console.log('📊 mapInfo:', mapData.value.dataMapInfo.mapInfo)
    console.log('📊 floors:', mapData.value.dataFloor.floors)

    // 지도 그리기
    statusMessage.value = '지도 렌더링 중...'
    if (!mapContainer.value) {
      throw new Error('지도 컨테이너를 찾을 수 없습니다')
    }

    const mapOption = {
      camera: '2d',
    }

    mapInstance.value = await dabeeoMaps.value.showMap(mapContainer.value, mapOption, mapData.value)
    console.log('✅ 지도 렌더링 완료')

    // POI 클릭 이벤트 등록 (mapContainer에 직접 등록)
    if (mapContainer.value) {
      mapContainer.value.addEventListener('poi-click', (e: any) => {
        console.log('🎯 POI 클릭 이벤트 발생!', e.detail)
        handlePOIClick(e.detail)
      })
      console.log('✅ poi-click 이벤트 리스너 등록 완료')
    }

    // 지도 정보 업데이트
    updateMapInfo()

    // POI 목록 로드
    loadPOIList()

    statusMessage.value = '✅ 인천공항 3층 지도 로드 완료!'
    isLoading.value = false
  } catch (err: any) {
    console.error('❌ 초기화 실패:', err)
    error.value = err.message || '지도 로드 중 오류가 발생했습니다'
    statusMessage.value = `❌ 오류: ${error.value}`
    isLoading.value = false
  }
}

/**
 * 지도 정보 업데이트
 */
const updateMapInfo = () => {
  if (!mapData.value) return

  const mapInfoData = mapData.value.dataMapInfo?.mapInfo
  const floors = mapData.value.dataFloor?.floors || []
  console.log('name[0] 키:', floors[0]?.name?.[0] ? Object.keys(floors[0].name[0]) : null)
  console.log('name[0] 값:', floors[0]?.name?.[0])

  const floorInfo = floors
    .map((f: any) => {
      if (Array.isArray(f.name) && f.name.length > 0) {
        // 다국어 객체에서 한국어 또는 첫 번째 언어 추출
        const nameObj = f.name[0]
        return (
          nameObj?.ko ||
          nameObj?.kr ||
          nameObj?.name ||
          nameObj?.text ||
          Object.values(nameObj)[0] ||
          f.id
        )
      }
      return f.name || f.id
    })
    .filter(Boolean)
    .join(', ')

  mapInfo.value = `
지도 이름: ${mapInfoData?.name || mapInfoData?.mapName || 'N/A'}
층 목록: ${floorInfo || 'N/A'}
버전: ${mapInfoData?.version || 'N/A'}
  `.trim()
}

/**
 * POI 목록 로드
 */
const loadPOIList = () => {
  if (!mapData.value) return

  try {
    // mapData.dataPoi에서 POI 목록 가져오기
    const pois = mapData.value.dataPoi?.pois || []
    poiList.value = pois
    console.log(`✅ POI 목록 로드 완료: ${pois.length}개`)
    console.log('POI 목록 샘플:', pois.slice(0, 3))
  } catch (err: any) {
    console.error('❌ POI 목록 로드 실패:', err)
  }
}

/**
 * POI 검색
 */
const searchPOI = () => {
  if (!poiSearchQuery.value) {
    filteredPOIs.value = []
    showPOIList.value = false
    return
  }

  const query = poiSearchQuery.value.toLowerCase()
  filteredPOIs.value = poiList.value
    .filter((poi: any) => {
      const title = poi.title?.toLowerCase() || ''
      const name = poi.name?.toLowerCase() || ''
      return title.includes(query) || name.includes(query)
    })
    .slice(0, 10) // 최대 10개만 표시

  showPOIList.value = filteredPOIs.value.length > 0
  console.log(`🔍 검색 결과: ${filteredPOIs.value.length}개`)
}

/**
 * POI 선택
 */
const selectPOI = (poi: any) => {
  console.log('🎯 POI 선택됨:', poi)
  selectedPOI.value = poi
  poiSearchQuery.value = ''
  showPOIList.value = false
  statusMessage.value = `🎯 POI 선택됨: ${poi.title || poi.name || 'Unknown'}`
}

/**
 * POI 클릭 핸들러 (이벤트용)
 */
const handlePOIClick = (poiData: any) => {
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
 * 출발지 설정
 */
const setStartLocation = async () => {
  if (!selectedPOI.value) {
    alert('POI를 먼저 선택해주세요')
    return
  }

  startPOI.value = selectedPOI.value

  // 기존 출발지 마커 삭제
  if (startMarkerId.value && mapInstance.value) {
    mapInstance.value.markers.clear(startMarkerId.value)
  }

  // 출발지 마커 추가 (파란색)
  try {
    const markerId = await mapInstance.value.markers.set({
      marker: [
        {
          x: selectedPOI.value.position?.x || selectedPOI.value.x,
          y: selectedPOI.value.position?.y || selectedPOI.value.y,
          iconOption: {
            iconUrl: 'https://assets.dabeeomaps.com/image/marker_blue.png',
            width: 80,
            height: 80,
            positionZ: 100,
          },
          textOption: {
            text: '출발',
            fontSize: 16,
            color: '#056CFE',
          },
        },
      ],
    })
    startMarkerId.value = markerId
    console.log('✅ 출발지 설정:', startPOI.value)
    statusMessage.value = `✅ 출발지 설정: ${startPOI.value.title || startPOI.value.name || 'Unknown'}`

    // 도착지도 설정되어 있으면 자동으로 경로 찾기
    if (endPOI.value) {
      await findRouteAuto()
    }
  } catch (err: any) {
    console.error('❌ 출발지 마커 추가 실패:', err)
    statusMessage.value = `❌ 출발지 설정 실패: ${err.message}`
  }

  // POI 카드 닫기
  selectedPOI.value = null
}

/**
 * 도착지 설정
 */
const setEndLocation = async () => {
  if (!selectedPOI.value) {
    alert('POI를 먼저 선택해주세요')
    return
  }

  endPOI.value = selectedPOI.value

  // 기존 도착지 마커 삭제
  if (endMarkerId.value && mapInstance.value) {
    mapInstance.value.markers.clear(endMarkerId.value)
  }

  // 도착지 마커 추가 (빨간색)
  try {
    const markerId = await mapInstance.value.markers.set({
      marker: [
        {
          x: selectedPOI.value.position?.x || selectedPOI.value.x,
          y: selectedPOI.value.position?.y || selectedPOI.value.y,
          iconOption: {
            iconUrl: 'https://assets.dabeeomaps.com/image/marker_red.png',
            width: 80,
            height: 80,
            positionZ: 100,
          },
          textOption: {
            text: '도착',
            fontSize: 16,
            color: '#FF0000',
          },
        },
      ],
    })
    endMarkerId.value = markerId
    console.log('✅ 도착지 설정:', endPOI.value)
    statusMessage.value = `✅ 도착지 설정: ${endPOI.value.title || endPOI.value.name || 'Unknown'}`

    // 출발지도 설정되어 있으면 자동으로 경로 찾기
    if (startPOI.value) {
      await findRouteAuto()
    }
  } catch (err: any) {
    console.error('❌ 도착지 마커 추가 실패:', err)
    statusMessage.value = `❌ 도착지 설정 실패: ${err.message}`
  }

  // POI 카드 닫기
  selectedPOI.value = null
}

/**
 * POI 카드 닫기
 */
const closePOICard = () => {
  selectedPOI.value = null
}

/**
 * 마커 추가
 */
const addMarker = async () => {
  if (!mapInstance.value) {
    alert('지도를 먼저 로드해주세요')
    return
  }

  try {
    const markerId = await mapInstance.value.markers.set({
      marker: [
        {
          x: markerX.value,
          y: markerY.value,
          iconOption: {
            iconUrl: 'https://assets.dabeeomaps.com/image/marker_blue.png',
            width: 50,
            height: 50,
            positionZ: 100,
          },
          textOption: {
            text: `마커 ${markerIds.value.length + 1}`,
            fontSize: 14,
            color: '#056CFE',
          },
        },
      ],
    })

    markerIds.value.push(markerId)
    console.log('✅ 마커 추가:', markerId, { x: markerX.value, y: markerY.value })
    statusMessage.value = `✅ 마커 추가됨 (${markerX.value}, ${markerY.value})`
  } catch (err: any) {
    console.error('❌ 마커 추가 실패:', err)
    statusMessage.value = `❌ 마커 추가 실패: ${err.message}`
  }
}

/**
 * 마커 전체 삭제
 */
const clearMarkers = () => {
  if (!mapInstance.value) return

  mapInstance.value.markers.clearAll()
  markerIds.value = []
  statusMessage.value = '✅ 모든 마커 삭제됨'
}

/**
 * 카메라 모드 변경
 */
const setCamera2D = () => {
  if (!mapInstance.value) return
  mapInstance.value.control.changeCamera('2d')
  statusMessage.value = '✅ 2D 모드로 전환'
}

const setCamera3D = () => {
  if (!mapInstance.value) return
  mapInstance.value.control.changeCamera('3d')
  statusMessage.value = '✅ 3D 모드로 전환'
}

/**
 * 줌 컨트롤
 */
const zoomIn = () => {
  if (!mapInstance.value) return
  try {
    mapInstance.value.control.zoomIn({ transition: true })
    statusMessage.value = '✅ 확대 완료'
  } catch (err: any) {
    console.error('❌ 확대 실패:', err)
    statusMessage.value = `❌ 확대 실패: ${err.message}`
  }
}

const zoomOut = () => {
  if (!mapInstance.value) return
  try {
    mapInstance.value.control.zoomOut({ transition: true })
    statusMessage.value = '✅ 축소 완료'
  } catch (err: any) {
    console.error('❌ 축소 실패:', err)
    statusMessage.value = `❌ 축소 실패: ${err.message}`
  }
}

/**
 * 자동 경로 찾기 (POI 기반)
 */
const findRouteAuto = async () => {
  if (!mapInstance.value || !mapData.value) {
    return
  }

  if (!startPOI.value || !endPOI.value) {
    return
  }

  try {
    statusMessage.value = '🔍 경로 탐색 중...'

    // 현재 층 ID 가져오기
    const defaultFloor = mapData.value.dataFloor?.floors?.find((f: any) => f.defaultYn === true)
    const floorId = defaultFloor?.id || mapData.value.dataFloor?.floors?.[0]?.id

    if (!floorId) {
      throw new Error('층 정보를 찾을 수 없습니다')
    }

    // 경로 찾기 요청
    const des = {
      origin: {
        position: {
          x: startPOI.value.position?.x || startPOI.value.x,
          y: startPOI.value.position?.y || startPOI.value.y,
        },
        floorId: floorId,
      },
      destination: {
        position: {
          x: endPOI.value.position?.x || endPOI.value.x,
          y: endPOI.value.position?.y || endPOI.value.y,
        },
        floorId: floorId,
      },
      type: ['recommendation'],
    }

    console.log('📊 경로 요청:', des)

    const naviResponse = await mapData.value.getRoute(des)
    console.log('✅ 경로 응답:', naviResponse)

    if (!naviResponse || !naviResponse.recommendation) {
      throw new Error('경로를 찾을 수 없습니다')
    }

    // 경로 그리기 옵션 (Studio와 동일하게)
    const naviOption = {
      origin: {
        markerOptions: {
          width: 30,
          height: 30,
          positionZ: 100,
          visibleIcon: true,
        },
      },
      destination: {
        markerOptions: {
          width: 30,
          height: 30,
          positionZ: 100,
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

    const startName = startPOI.value.title || startPOI.value.name || '출발지'
    const endName = endPOI.value.title || endPOI.value.name || '도착지'

    console.log('✅ 경로 그리기 성공')
    statusMessage.value = `✅ 경로 찾기 성공! ${startName} → ${endName}`
  } catch (err: any) {
    console.error('❌ 경로 찾기 실패:', err)
    statusMessage.value = `❌ 경로 찾기 실패: ${err.message}`
  }
}

/**
 * 경로 삭제
 */
const clearRoute = () => {
  if (!mapInstance.value) {
    statusMessage.value = '⚠️ 지도를 먼저 로드해주세요'
    return
  }

  if (!currentRoute.value) {
    statusMessage.value = '⚠️ 삭제할 경로가 없습니다'
    return
  }

  try {
    // 애니메이션이 실행 중이면 먼저 정지
    if (isAnimating.value) {
      stopAnimation()
    }

    // 문서에 따라 routeSimulation.clear() 사용
    mapInstance.value.routeSimulation.clear()
    currentRoute.value = null
    statusMessage.value = '✅ 경로 삭제 완료'
    console.log('✅ 경로 삭제 완료')
  } catch (err: any) {
    console.error('❌ 경로 삭제 실패:', err)
    statusMessage.value = `❌ 경로 삭제 실패: ${err.message}`
  }
}

/**
 * 모의주행 애니메이션 시작
 */
const startAnimation = () => {
  if (!mapInstance.value || !currentRoute.value) {
    statusMessage.value = '⚠️ 경로를 먼저 설정해주세요'
    return
  }

  try {
    // 애니메이션 옵션 설정
    const animOption = {
      zoom: 19, // 모의주행 시 카메라가 아이콘을 따라 이동
      speedRate: 50, // 길찾기 애니메이션 속도
      changeFloorDelay: 1000, // 층 변경 시 1초 딜레이
      removeIcon: true, // 종료 시 아이콘 제거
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
    console.log('▶️ 모의주행 애니메이션 시작')
  } catch (err: any) {
    console.error('❌ 모의주행 시작 실패:', err)
    statusMessage.value = `❌ 모의주행 시작 실패: ${err.message}`
  }
}

/**
 * 모의주행 애니메이션 정지
 */
const stopAnimation = () => {
  if (!mapInstance.value) {
    return
  }

  try {
    mapInstance.value.routeSimulation.stop()
    isAnimating.value = false
    statusMessage.value = '⏸️ 모의주행 정지'
    console.log('⏸️ 모의주행 애니메이션 정지')
  } catch (err: any) {
    console.error('❌ 모의주행 정지 실패:', err)
    statusMessage.value = `❌ 모의주행 정지 실패: ${err.message}`
  }
}

// Lifecycle
onMounted(() => {
  init()
})

onBeforeUnmount(() => {
  if (mapInstance.value) {
    mapInstance.value.context.cleanup()
  }
})
</script>

<template>
  <div class="dabeeomaps-test-page">
    <div class="sidebar">
      <div class="section">
        <h3>📍 인천공항 3층 지도</h3>
        <div :class="['status', error ? 'error' : isLoading ? 'info' : 'success']">
          {{ statusMessage }}
        </div>
      </div>

      <div class="section">
        <h3>🎯 마커 테스트</h3>
        <input v-model.number="markerX" type="number" placeholder="X 좌표 (예: 2000)" />
        <input v-model.number="markerY" type="number" placeholder="Y 좌표 (예: 1000)" />
        <button @click="addMarker">마커 추가</button>
        <button @click="clearMarkers">마커 전체 삭제</button>
      </div>

      <div class="section">
        <h3>🗺️ 카메라 컨트롤</h3>
        <button @click="setCamera2D">2D 모드</button>
        <button @click="setCamera3D">3D 모드</button>
        <button @click="zoomIn">확대 (+)</button>
        <button @click="zoomOut">축소 (-)</button>
      </div>

      <div class="section">
        <h3>🚶 길찾기 (POI 검색)</h3>

        <!-- POI 검색 입력 -->
        <div class="poi-search">
          <input
            v-model="poiSearchQuery"
            @input="searchPOI"
            type="text"
            placeholder="POI 검색 (예: 스타벅스)"
            class="poi-search-input"
          />
          <div v-if="showPOIList" class="poi-search-results">
            <div
              v-for="poi in filteredPOIs"
              :key="poi.id"
              @click="selectPOI(poi)"
              class="poi-search-item"
            >
              {{ poi.title || poi.name }}
            </div>
          </div>
        </div>

        <!-- 선택된 POI가 있으면 POI 카드 표시 -->
        <div v-if="selectedPOI" class="poi-card">
          <div class="poi-card-header">
            <h4>{{ selectedPOI.title || selectedPOI.name || 'Unknown POI' }}</h4>
            <button class="close-btn" @click="closePOICard">×</button>
          </div>
          <div class="poi-card-body">
            <p class="poi-location">
              <span class="label">위치:</span>
              <span>인천공항 제1터미널(3층)</span>
            </p>
            <p class="poi-coords" v-if="selectedPOI.position || selectedPOI.x">
              <span class="label">좌표:</span>
              <span
                >({{ selectedPOI.position?.x || selectedPOI.x }},
                {{ selectedPOI.position?.y || selectedPOI.y }})</span
              >
            </p>
          </div>
          <div class="poi-card-actions">
            <button class="start-btn" @click="setStartLocation">출발지로 설정</button>
            <button class="arrive-btn" @click="setEndLocation">도착지로 설정</button>
          </div>
        </div>

        <!-- 출발지/도착지 정보 표시 -->
        <div v-if="!selectedPOI" class="route-info">
          <div class="route-location">
            <span class="icon">🔵</span>
            <div class="location-details">
              <span class="label">출발지:</span>
              <span class="value">{{ startPOI ? startPOI.title || startPOI.name : '미설정' }}</span>
            </div>
          </div>
          <div class="route-location">
            <span class="icon">🔴</span>
            <div class="location-details">
              <span class="label">도착지:</span>
              <span class="value">{{ endPOI ? endPOI.title || endPOI.name : '미설정' }}</span>
            </div>
          </div>
        </div>

        <!-- 모의주행 컨트롤 버튼 -->
        <div v-if="currentRoute && !selectedPOI" class="animation-controls">
          <button v-if="!isAnimating" @click="startAnimation" class="play-btn">▶️ Play</button>
          <button v-if="isAnimating" @click="stopAnimation" class="stop-btn">⏸️ Stop</button>
        </div>

        <button v-if="currentRoute" @click="clearRoute" class="clear-route-btn">경로 삭제</button>
        <p class="help-text">💡 지도에서 POI를 클릭하세요</p>
      </div>

      <div class="section">
        <h3>📊 지도 정보</h3>
        <div class="info">{{ mapInfo }}</div>
      </div>
    </div>

    <div class="map-wrapper">
      <div v-if="isLoading" class="loading">
        <div class="loading-spinner"></div>
        <p>{{ statusMessage }}</p>
      </div>
      <div ref="mapContainer" class="map-container"></div>
    </div>
  </div>
</template>

<style scoped>
.dabeeomaps-test-page {
  display: flex;
  height: 100vh;
}

.sidebar {
  width: 300px;
  padding: 20px;
  background: #f5f5f5;
  overflow-y: auto;
}

.map-wrapper {
  flex: 1;
  position: relative;
}

.map-container {
  width: 100%;
  height: 100%;
}

.section {
  margin-bottom: 20px;
  padding: 15px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.section h3 {
  margin: 0 0 10px 0;
  font-size: 14px;
  color: #333;
}

button {
  width: 100%;
  padding: 10px;
  margin: 5px 0;
  border: none;
  border-radius: 4px;
  background: #056cfe;
  color: white;
  cursor: pointer;
  font-size: 14px;
}

button:hover {
  background: #0451c7;
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

input {
  width: 100%;
  padding: 8px;
  margin: 5px 0;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #666;
  margin-top: 10px;
  margin-bottom: 5px;
}

.route-inputs label:first-child {
  margin-top: 0;
}

.status,
.info {
  padding: 10px;
  border-radius: 4px;
  font-size: 12px;
  margin-top: 10px;
  white-space: pre-line;
}

.info {
  background: #e3f2fd;
}

.error {
  background: #ffebee;
  color: #c62828;
}

.success {
  background: #e8f5e9;
  color: #2e7d32;
}

.loading {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #056cfe;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 15px;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.loading p {
  color: #333;
  font-size: 14px;
  margin: 0;
}

/* POI 검색 스타일 */
.poi-search {
  position: relative;
  margin-bottom: 15px;
}

.poi-search-input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

.poi-search-input:focus {
  outline: none;
  border-color: #056cfe;
}

.poi-search-results {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-top: 4px;
  max-height: 200px;
  overflow-y: auto;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.poi-search-item {
  padding: 10px;
  cursor: pointer;
  border-bottom: 1px solid #f0f0f0;
  font-size: 14px;
  transition: background-color 0.2s;
}

.poi-search-item:hover {
  background-color: #f5f5f5;
}

.poi-search-item:last-child {
  border-bottom: none;
}

/* POI 카드 스타일 */
.poi-card {
  background: white;
  border: 2px solid #056cfe;
  border-radius: 8px;
  padding: 15px;
  margin: 10px 0;
  box-shadow: 0 4px 8px rgba(5, 108, 254, 0.2);
}

.poi-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.poi-card-header h4 {
  margin: 0;
  font-size: 16px;
  color: #333;
  font-weight: 600;
}

.close-btn {
  width: auto;
  padding: 4px 10px;
  margin: 0;
  background: #f5f5f5;
  color: #666;
  font-size: 20px;
  line-height: 1;
  border-radius: 4px;
}

.close-btn:hover {
  background: #e0e0e0;
  color: #333;
}

.poi-card-body {
  margin-bottom: 12px;
}

.poi-card-body p {
  margin: 8px 0;
  font-size: 13px;
  color: #666;
}

.poi-card-body .label {
  font-weight: 600;
  color: #333;
  margin-right: 5px;
}

.poi-card-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.start-btn,
.arrive-btn {
  padding: 10px;
  margin: 0;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
}

.start-btn {
  background: #056cfe;
}

.start-btn:hover {
  background: #0451c7;
}

.arrive-btn {
  background: #ff5252;
}

.arrive-btn:hover {
  background: #e03e3e;
}

/* 경로 정보 스타일 */
.route-info {
  margin: 10px 0;
}

.route-location {
  display: flex;
  align-items: center;
  padding: 10px;
  background: #f9f9f9;
  border-radius: 4px;
  margin-bottom: 8px;
}

.route-location .icon {
  font-size: 20px;
  margin-right: 10px;
}

.location-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.location-details .label {
  font-size: 11px;
  color: #999;
  font-weight: 600;
  text-transform: uppercase;
}

.location-details .value {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

/* 모의주행 컨트롤 */
.animation-controls {
  margin: 15px 0;
  display: flex;
  gap: 10px;
}

.play-btn {
  flex: 1;
  background: #4caf50;
  color: white;
  padding: 12px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.play-btn:hover {
  background: #45a049;
}

.stop-btn {
  flex: 1;
  background: #ff9800;
  color: white;
  padding: 12px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.stop-btn:hover {
  background: #e68900;
}

.clear-route-btn {
  background: #ff5252;
  margin-top: 10px;
}

.clear-route-btn:hover {
  background: #e03e3e;
}

.help-text {
  font-size: 12px;
  color: #999;
  text-align: center;
  margin: 15px 0 5px;
}
</style>
