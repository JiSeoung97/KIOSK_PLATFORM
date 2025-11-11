<script setup lang="ts">
import { ref, onMounted, watch, onBeforeUnmount, computed } from 'vue'
// import { loadNaverMapsSDK } from '@/plugins/naverMaps'
import { useMapStore } from '@/stores/map'
import { Language, useLanguageStore } from '@/stores/language'
import { useUiStore } from '@/stores/ui'
// import { useMarkerData } from '@/composables/useMarkerData'
import { useDabeeoMap } from '@/composables/useDabeeoMap'

const props = defineProps<{
  center: { lat: number; lng: number }
  zoom: number
}>()

const emit = defineEmits<{
  'map-ready': [map: naver.maps.Map]
  'marker-click': [marker: naver.maps.Marker]
  'map-click': [latlng: { lat: number; lng: number }]
  'zoom-changed': [zoom: number]
}>()

// store
const mapStore = useMapStore()
const languageStore = useLanguageStore()
const uiStore = useUiStore()

const mapInstance = ref<naver.maps.Map | null>(null)

// language
const isSelect = ref<boolean>(true)
const boardingBtn = computed((): string => {
  return mapStore.isBoardingGate
    ? languageStore.languageDatas.boardingGate + ' : ' + mapStore.boardingGateNum
    : languageStore.languageDatas.boardingGate
})
// const initMap = () => {
//   const mapOptions = {
//     center: new naver.maps.LatLng(props.center.lat, props.center.lng),
//     zoom: 16,
//     mapTypes: new naver.maps.MapTypeRegistry({
//       normal: naver.maps.NaverStyleMapTypeOptions.getVectorMap(),
//     }),
//     mapDataControl: false,
//     disableKineticPan: false,
//     tileSpare: 5,
//     scaleControl: false,
//     logoControl: true,
//     logoControlOptions: {
//       position: naver.maps.Position.TOP_RIGHT,
//     },
//     zoomControl: false,
//     scrollWheel: true,
//     maxZoom: 20,
//     minZoom: 15,
//   }

//   return new naver.maps.Map('map', mapOptions)
// }

// 지도 이동
const movePoint = (newCenter: naver.maps.LatLng) => {
  if (!mapInstance.value) return

  let transition = {
    duration: 100,
    easing: 'easeOutCubic',
  }
  mapInstance.value.panTo(newCenter, transition)
}

const handleSelectLang = () => {
  isSelect.value = !isSelect.value
}

const handleSelectLangArray = (lang: Language) => {
  console.log(lang)
  isSelect.value = !isSelect.value
  languageStore.setlangArray(lang)
}
const handleGateModalOpen = () => {
  console.log('gatemodal')
  uiStore.isGateModalOpen = true
}
const handleMoveBoardingGate = () => {
  console.log('moveGate')
  if (!mapStore.isBoardingGate || mapStore.boardingMarker == null) {
    console.log('modalOpen')
    handleGateModalOpen()
  } else {
    const position = mapStore.boardingMarker.getPosition()
    mapStore.center = { lat: position.lat(), lng: position.lng() }
  }
}
watch(
  () => props.center,
  (newCenter) => {
    movePoint(new naver.maps.LatLng(newCenter.lat, newCenter.lng))
  }
)

watch(
  () => mapStore.zoom,
  (newZoom, oldZoom) => {
    console.log(newZoom, ', ', oldZoom)

    // 18을 경계로만 실행
    const crossedBoundary = (oldZoom <= 18 && newZoom > 18) || (oldZoom > 18 && newZoom <= 18)

    if (crossedBoundary) {
      // mapStore.hideMarkerByZoomLv()
    }
  }
)
onMounted(async () => {
  useDabeeoMap().init()
  // await loadNaverMapsSDK()
  // mapInstance.value = initMap()
  // useMarkerData.init()

  // naver.maps.Event.addListener(mapInstance.value, 'click', (e: any) => {
  //   emit('map-click', { lat: e.coord.lat(), lng: e.coord.lng() })
  // })

  // naver.maps.Event.addListener(mapInstance.value, 'zoom_changed', (zoom: number) => {
  //   emit('zoom-changed', zoom)
  // })

  // emit('map-ready', mapInstance.value)
})

onBeforeUnmount(() => {
  mapStore.clearAllMapListener()
  mapStore.clearAllMarkers()
  if (mapInstance.value) {
    mapInstance.value.destroy()
    mapInstance.value = null
  }
})
</script>
<template>
  <div id="map" ref="mapContainer">
    <div class="custom-box">
      <div class="select-lang" @click="handleSelectLang">
        <img class="language-icon" src="@/assets/images/languageIcon.svg" />
        {{ languageStore.languageDatas[languageStore.language] }}
        <img
          class="arrow-icon"
          :src="isSelect ? 'src/assets/images/up.svg' : 'src/assets/images/dropDown.svg'"
        />
      </div>
      <div class="boarding-info" @click="handleMoveBoardingGate">
        {{ boardingBtn }}
      </div>

      <div class="boarding-modal-btn" v-if="mapStore.isBoardingGate" @click="handleGateModalOpen">
        <img class="boarding-icon" src="@/assets/images/boardingIcon.webp" />
      </div>
    </div>
    <div class="language-change" v-if="isSelect">
      <div
        class="map-lang"
        v-for="lang in languageStore.langArray"
        :key="lang"
        @click="handleSelectLangArray(lang)"
      >
        {{ `${languageStore.languageOrigin(lang)}(${languageStore.languageDatas[lang]}) ` }}
      </div>
    </div>
  </div>
</template>
<style scoped>
#map {
  width: 100%;
  height: 60vh;
  z-index: 1;
  position: relative;
}
.custom-box {
  position: relative;
  display: flex;
  width: 100%;
  height: fit-content;
  justify-content: space-between;
  z-index: 50;
}
.select-lang {
  height: 2rem;
  width: 8rem;
  display: flex;
  justify-content: baseline;
  align-items: center;
  background-color: var(--bg-white);
  padding-left: 5px;
  margin-top: 15px;
  margin-left: 10px;
  font-size: 0.8rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  border-radius: 15px;
  z-index: 50;
}
.language-change {
  display: flex;
  position: absolute;
  height: 8rem;
  width: 10rem;
  background-color: var(--bg-white);
  margin-top: 10px;
  margin-left: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  border-radius: 4px;
  font-size: 0.6rem;
  z-index: 50;
  flex-direction: column;
}
.map-lang {
  width: 100%;
  height: 2rem;
  display: flex;
  align-items: center;
  padding-left: 5px;
}
.boarding-info {
  display: flex;
  height: 2rem;
  width: auto;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  margin-top: 15px;
  background-color: var(--bg-white);
  color: #000;
  font-size: 0.8rem;
  border-radius: 15px;
  align-items: center;
  justify-content: center;
  padding: 1px 10px 1px 10px;
  z-index: 100;
  margin-left: auto;
  margin-right: 10px;
  position: relative;
  cursor: pointer;
}
.boarding-modal-btn {
  display: flex;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 900;
  height: 2rem;
  width: 2rem;
  padding: 1px;
  margin-right: 10px;
  margin-top: 15px;
  background-color: var(--bg-white);
  color: var(--bg-black);
  font-size: 0.8rem;
  border-radius: 15px 15px 15px 15px;
  align-items: center;
  justify-content: center;
}
.boarding-info:hover {
  padding: 0 9px 0 9px;
  border: 1px solid var(--primary-hover);
}
.boarding-icon {
  height: 20px;
  width: 20px;
}
.language-icon {
  height: 1.75vh;
  margin-right: 5px;
  margin-left: 5px;
}
.arrow-icon {
  height: 70%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  margin-right: 15px;
}
.boarding-modal-btn:hover {
  padding: 0;
  border: 1px solid var(--primary-hover);
}
</style>
