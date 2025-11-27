import { ref } from 'vue'
import { Maps, SERVER_TYPE, CAMERA_TYPE } from 'dabeeomaps'
import { useDabeeoStore } from '@/stores/daBeeoMap'

export const useDabeeoMap = () => {
  const CLIENT_ID = import.meta.env.VITE_API_CLIENT_ID
  const CLIENT_SECRET = import.meta.env.VITE_CLIENT_SECRET

  const mapContainer = ref<HTMLElement | null>(null)
  const dabeeoMaps = ref<Maps | null>(null)

  // Store 사용
  const dabeeoStore = useDabeeoStore()

  /**
   * 다비오맵스 초기화
   */
  const init = async () => {
    try {
      dabeeoStore.isLoading = true
      dabeeoStore.error = null
      dabeeoStore.statusMessage = '다비오맵스 라이브러리 로드 중...'
      mapContainer.value = document.getElementById('map')
      // Maps 객체 생성
      dabeeoMaps.value = new Maps()
      console.log('✅ Maps 객체 생성 완료')

      // 지도 데이터 가져오기
      dabeeoStore.statusMessage = '인천공항 3층 지도 데이터 로딩 중...'
      const mapData = await dabeeoMaps.value.getMapData({
        clientId: CLIENT_ID,
        clientSecret: CLIENT_SECRET,
        serverType: SERVER_TYPE.STUDIO4,
      })
      console.log('✅ 지도 데이터 로드 완료')
      console.log('📊 mapInfo:', mapData.dataMapInfo.getMapInfo())
      console.log('📊 floors:', mapData.dataFloor.getFloors())

      // 지도 그리기
      dabeeoStore.statusMessage = '지도 렌더링 중...'
      if (!mapContainer.value) {
        throw new Error('지도 컨테이너를 찾을 수 없습니다')
      }

      const mapOption = {
        camera: CAMERA_TYPE.D2,
      }

      const map = await dabeeoMaps.value.showMap(mapContainer.value, mapOption, mapData)

      if (!map) {
        throw new Error('지도 렌더링 실패')
      }
      console.log('✅ 지도 렌더링 완료')

      // Store에 Map 인스턴스 설정
      dabeeoStore.setMapInstance(map, mapData)

      // POI 클릭 이벤트 등록
      if (mapContainer.value) {
        mapContainer.value.addEventListener('poi-click', (e: any) => {
          console.log('🎯 POI 클릭 이벤트 발생!', e.detail)
          // poi-click 이벤트는 전체 POI 객체가 아닌 id만 전달할 수 있음
          // Store에서 ID로 POI를 찾아서 선택하도록 처리
          dabeeoStore.handlePOIClick(e.detail)
        })
        console.log('✅ poi-click 이벤트 리스너 등록 완료')
      }

      // POI 목록 로드
      dabeeoStore.loadPOIList()

      dabeeoStore.statusMessage = '✅ 인천공항 3층 지도 로드 완료!'
      dabeeoStore.isLoading = false
    } catch (err: any) {
      console.error('❌ 초기화 실패:', err)
      dabeeoStore.error = err.message || '지도 로드 중 오류가 발생했습니다'
      dabeeoStore.statusMessage = `❌ 오류: ${dabeeoStore.error}`
      dabeeoStore.isLoading = false
    }
  }

  const reRender = async () => {
    try {
      console.log('🔄 지도 재렌더링 시작...')

      // 1. DOM 컨테이너 확인
      mapContainer.value = document.getElementById('map')
      if (!mapContainer.value) {
        throw new Error('지도 컨테이너를 찾을 수 없습니다')
      }

      // 2. Store에서 기존 데이터 가져오기
      const storedMaps = new Maps()
      const storedMapData = dabeeoStore.mapData

      if (!storedMaps || !storedMapData) {
        console.log('⚠️ 저장된 지도 데이터 없음, 전체 초기화')
        await init()
        return
      }

      // 3. showMap()만 다시 호출 (빠름!)
      dabeeoStore.isLoading = true
      dabeeoStore.statusMessage = '지도 재렌더링 중...'

      const mapOption = {
        camera: CAMERA_TYPE.D2,
      }

      const map = await storedMaps.showMap(mapContainer.value, mapOption, storedMapData)

      if (!map) {
        throw new Error('지도 렌더링 실패')
      }

      console.log('✅ 지도 재렌더링 완료')

      // 4. Store 업데이트
      dabeeoStore.setMapInstance(map, storedMapData)

      // 5. POI 클릭 이벤트 재등록
      if (mapContainer.value) {
        mapContainer.value.addEventListener('poi-click', (e: any) => {
          console.log('🎯 POI 클릭 이벤트 발생!', e.detail)
          dabeeoStore.handlePOIClick(e.detail)
        })
        console.log('✅ poi-click 이벤트 리스너 재등록 완료')
      }

      dabeeoStore.statusMessage = '✅ 지도 재렌더링 완료!'
      dabeeoStore.isLoading = false
    } catch (err: any) {
      console.error('❌ 재렌더링 실패:', err)
      console.log('⚠️ 전체 초기화로 폴백')
      await init()
    }
  }

  return {
    mapContainer,
    init,
    reRender,
  }
}
