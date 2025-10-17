<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { MapViewProps, MapViewEmits } from '../plugins/naverMaps'
let props = defineProps<MapViewProps>()
let emits = defineEmits<MapViewEmits>()

const mapContainer = ref<HTMLElement | null>(null)
const mapInstance = ref<naver.maps.Map | null>(null)
const markers = ref<naver.maps.Marker[]>([])
const polylines = ref<naver.maps.Polyline[]>([])

const initMap = () => {
  const mapOptions = {
    center: new naver.maps.LatLng(props.center.lat, props.center.lng),
    zoom: props.zoom,
    mapTypes: new naver.maps.MapTypeRegistry({
      normal: naver.maps.NaverStyleMapTypeOptions.getVectorMap(),
    }),
    mapDataControl: false,
    disableKineticPan: false,
    tileSpare: 5,
    scaleControl: false,
    logoControl: true,
    logoControlOptions: {
      position: naver.maps.Position.TOP_RIGHT,
    },
    zoomControl: false,
    scrollWheel: true,
    maxZoom: 20,
    minZoom: 16,
  }

  return new naver.maps.Map('map', mapOptions)
}

// 마커 생성
const createMarker = (markerInfos) => {
  markers.value.forEach((marker) => {
    marker.setMap(null)
  })
  markers.value = []
  markerInfos.array.forEach((markerInfo) => {
    const marker = new naver.maps.Marker({
      position: new naver.maps.LatLng(markerInfo.position.lat, markerInfo.position.lng),
      map: mapInstance.value,
      icon: markerInfo.icon,
      title: markerInfo.title,
    })

    naver.maps.Event.addListener(marker, 'click', () => {
      emits('marker-click', marker)
      movePoint(marker.getPosition())
    })

    markers.value.push(marker)
  })
}

// 지도 이동
const movePoint = (newCenter) => {
  let movePoint = new naver.maps.LatLng(newCenter.lat, newCenter.lng)
  let transition = {
    duration: 100,
    easing: 'easeOutCubic',
  }
  mapInstance.value.panTo(movePoint, transition)
}

// 폴리라인 생성
const createPolyline = (position) => {
  let polyline = new naver.maps.Polyline({
    map: null,
    path: position,
    clickable: false,
    strokeColor: 'var(--primary-lighter)',
    strokeOpacity: 0.1,
    strokeWeight: 40,
    strokeLineCap: 'butt',
  })
  polylines.value.push(polyline)
}

// to be
// 추후 마커별 폴리라인 path 만들 예정
watch(
  () => props.center,
  (newCenter) => {
    movePoint(newCenter)
  }
)
watch(
  () => props.markers,
  (markerInfos) => {
    createMarker(markerInfos)
  }
)
onMounted(() => {
  mapInstance.value = initMap()
  emits('map-ready', mapInstance.value)
})
</script>
<template>
  <div id="map"></div>
</template>
<style scoped>
#map {
  width: 100%;
  height: 70vh;
  z-index: 1;
  position: relative;
}
</style>
