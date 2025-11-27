<script setup lang="ts">
import SearchInput from '@/components/common/searchInput.vue'
import POIList from '@/components/searchPOI/POIList.vue'
import { ref, computed, onMounted } from 'vue'
import { useDabeeoStore } from '@/stores/daBeeoMap'
import { useRouter, useRoute } from 'vue-router'
import { IPoi } from 'dabeeomaps/dist/src/model/map/IPoi'

const dabeeoStore = useDabeeoStore()
const router = useRouter()
const route = useRoute()
const searchResults = computed(() => dabeeoStore.filteredPOIs)

// Direction 모드용 검색어 ref 추가
const startQuery = ref<string>('') // 출발지 검색어
const endQuery = ref<string>('') // 도착지 검색어

// Query parameter에서 type 가져오기
const pageType = ref<'search' | 'direction' | null>(null)

onMounted(async () => {
  // URL query에서 type 파라미터 읽기
  const type = route.query.type as string
  if (type === 'search' || type === 'direction') {
    pageType.value = type
    console.log('페이지 타입:', type)
  }

  if (type === 'direction') {
    await dabeeoStore.autoSetStartLocation()
  }
  if (dabeeoStore.startPOI?.title) {
    startQuery.value = dabeeoStore.startPOI.title
  }
  if (dabeeoStore.endPOI?.title) {
    endQuery.value = dabeeoStore.endPOI.title
  }
})
// SearchInput에서 실시간 검색어 수신
const handleSearchInput = (query: string) => {
  // Store에 검색어 저장
  dabeeoStore.poiSearchQuery = query

  // 검색 실행
  if (query.length >= 1) {
    // 1글자 이상일 때 검색
    dabeeoStore.searchPOI()
  } else {
    // 검색어가 없으면 결과 초기화
    dabeeoStore.filteredPOIs = []
    dabeeoStore.showPOIList = false
  }
}
const handleReturn = () => {
  dabeeoStore.poiSearchQuery = ''
  router.push('/congestion')
}

// Enter 키로 검색 실행
const handleSearch = (query: string) => {
  dabeeoStore.poiSearchQuery = query
  dabeeoStore.searchPOI()
}

// 출발지 검색 (direction 모드)
const handleStartSearch = () => {
  if (startQuery.value.trim()) {
    dabeeoStore.poiSearchQuery = startQuery.value
    dabeeoStore.searchPOI()
  }
}

// 도착지 검색 (direction 모드)
const handleEndSearch = () => {
  if (endQuery.value.trim()) {
    dabeeoStore.poiSearchQuery = endQuery.value
    dabeeoStore.searchPOI()
  }
}

// 출발지/도착지 교환
const handleSwapLocations = () => {
  const temp = startQuery.value
  startQuery.value = endQuery.value
  endQuery.value = temp
}

// 도착지, 출발지 초기화
const handleResetEnd = () => {
  endQuery.value = ''
  startQuery.value = ''
  dabeeoStore.clearLocations()
}
// 추후 개발
// const handleSelectPOI = (poi: any) => {
//   dabeeoStore.selectPOI(poi)
//   console.log('선택된 POI:', poi)
// }
const handleClickStart = (startPoi: IPoi) => {
  startQuery.value = startPoi.title
  dabeeoStore.startPOI = startPoi
  pageType.value = 'direction'
}
const handleClickArrive = (endPoi: IPoi) => {
  endQuery.value = endPoi.title
  dabeeoStore.endPOI = endPoi
  pageType.value = 'direction'
}
</script>
<template>
  <div class="search-poi-bg">
    <div class="search-bg">
      <div class="return-map" @click="handleReturn">← 맵으로 돌아가기</div>
      <SearchInput
        v-if="pageType == 'search'"
        @update-data="handleSearchInput"
        @search="handleSearch"
        :search="'poi'"
      ></SearchInput>
      <div class="direction" v-if="pageType == 'direction'">
        <div class="poi-box">
          <div class="icon-box">
            <div class="out-circle">
              <div class="in-circle"></div>
            </div>
          </div>
          <input
            class="searching-box"
            v-model="startQuery"
            @keyup.enter="handleStartSearch"
            placeholder="출발지 선택"
          />
          <div class="change-box" @click="handleSwapLocations">
            <img src="@/assets/images/poi_change.svg" />
          </div>
        </div>
        <div class="poi-box">
          <div class="icon-box">
            <img src="@/assets/images/subtract.svg" />
          </div>
          <input
            class="searching-box"
            v-model="endQuery"
            @keyup.enter="handleEndSearch"
            placeholder="도착지 선택"
          />
          <div class="reset-box" @click="handleResetEnd">&times;</div>
        </div>
      </div>
    </div>
    <POIList
      :poiList="searchResults"
      @start-poi="handleClickStart"
      @arrive-poi="handleClickArrive"
    ></POIList>
  </div>
</template>
<style scoped>
.search-poi-bg {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 430px;
  height: 100vh;
  min-height: 100vh;
  background-color: var(--bg-white);
  overflow: auto;
}
.search-bg {
  padding-top: 10px;
  padding-bottom: 15px;
  border-bottom: 1px solid var(--gray-250);
  position: sticky; /* ✅ 상단 고정 */
  top: 0;
  z-index: 10; /* POIList 위에 표시 */
  background-color: var(--bg-white);
}
.return-map {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 2rem;
  width: 157px;
  font-size: 16px;
  background-color: var(--bg-white);
  border: 1px solid var(--gray-250);
  border-radius: 1rem;
  margin-top: 10px;
  margin-bottom: 20px;
  margin-left: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}
.searching-box {
  display: flex;
  height: 50px;
  width: 315px;
  border: 1px solid var(--gray-250);
  background-color: var(--gray-150);
  font-size: 16px;
  font-weight: 500;
  padding-left: 10px;
}
.poi-box {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-bottom: 5px;
}
.icon-box {
  height: 50px;
  width: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.out-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 17.41px;
  width: 17.41px;
  background-color: var(--blue-100);
  border-radius: 50%;
}
.in-circle {
  height: 7.74px;
  width: 7.74px;
  background-color: var(--blue-400);
  border-radius: 50%;
}
.change-box {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  width: 50px;
  font-size: 25px;
  padding: auto;
}
.reset-box {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  width: 50px;
  font-size: 25px;
  padding: auto;
}
.poi-box:first-child .icon-box::after {
  content: '';
  position: absolute;
  width: 0;
  left: 50%; /* 아이콘 위치에 맞게 조정 */
  top: 100%; /* 아이콘 아래 시작점 */
  transform: translate(-50%, -10px);
  height: 30px;
  border-left: 2px dashed var(--gray-425);
  z-index: 50;
}
</style>
