<script setup lang="ts">
import { ref, onMounted, watch, onBeforeUnmount } from 'vue'
import { loadNaverMapsSDK } from '@/plugins/naverMaps'
import { useMapStore } from '@/stores/map'

const props = defineProps<{
  center: { lat: number; lng: number }
  zoom: number
  markers?: Array<{
    position: { lat: number; lng: number }
    icon?: string
    title?: string
  }>
  polylines?: Array<{
    path: [naver.maps.LatLng, naver.maps.LatLng]
    strokeColor: string
    strokeWeight: number
  }>
}>()
const emit = defineEmits<{
  'map-ready': [map: naver.maps.Map]
  'marker-click': [marker: naver.maps.Marker]
  'map-click': [latlng: { lat: number; lng: number }]
  'zoom-changed': [zoom: number]
}>()

// 상태관리
const mapStore = useMapStore()

const mapListener = ref<naver.maps.MapEventListener[]>([])
const mapInstance = ref<naver.maps.Map | null>(null)

const initMap = () => {
  const mapOptions = {
    center: new naver.maps.LatLng(props.center.lat, props.center.lng),
    zoom: 16,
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
    minZoom: 15,
  }

  return new naver.maps.Map('map', mapOptions)
}

// 마커 생성
const createMarker = (
  markerInfos: Array<{
    position: { lat: number; lng: number }
    icon?: string
    title?: string
  }>
) => {
  markerInfos?.forEach((markerInfo) => {
    const marker = new naver.maps.Marker({
      position: new naver.maps.LatLng(markerInfo.position.lat, markerInfo.position.lng),
      map: mapInstance.value,
      title: markerInfo.title,
      icon: {
        content: markerInfo.icon,
        size: new naver.maps.Size(27, 35),
        anchor: new naver.maps.Point(0, 30),
      },
    })

    const markerClick = naver.maps.Event.addListener(marker, 'click', () => {
      emit('marker-click', marker)
      movePoint(marker.getPosition())
      mapStore.selectedMarker = marker
    })
    mapListener.value.push(markerClick)
    mapStore.addMarker(marker)
  })
}

// 지도 이동
const movePoint = (newCenter: naver.maps.LatLng) => {
  if (!mapInstance.value) return

  let transition = {
    duration: 100,
    easing: 'easeOutCubic',
  }
  mapInstance.value.panTo(newCenter, transition)
}

// 폴리라인 생성
// const createPolyline = (
//   newPolylines: Array<{
//     path: [naver.maps.LatLng, naver.maps.LatLng]
//     strokeColor: string
//     strokeWeight: number
//   }>
// ) => {
//   newPolylines.forEach((polyline) => {
//     let newPolyline = new naver.maps.Polyline({
//       map: mapInstance.value,
//       path: polyline.path,
//       clickable: false,
//       strokeColor: polyline.strokeColor,
//       strokeOpacity: 0.1,
//       strokeWeight: polyline.strokeWeight,
//       strokeLineCap: 'butt',
//     })
//     polylines.value.push(newPolyline)
//   })
// }

watch(
  () => props.center,
  (newCenter) => {
    movePoint(new naver.maps.LatLng(newCenter.lat, newCenter.lng))
  }
)
watch(
  () => props.markers,
  (markerInfos) => {
    if (markerInfos) {
      createMarker(markerInfos)
    }
  }
)
// watch(
//   () => props.polylines,
//   (polylines) => {
//     if (polylines) {
//       createPolyline(polylines)
//     }
//   }
// )

watch(
  () => mapStore.zoom,
  (newZoom) => {
    console.log(newZoom)
    // 추후 성능 개선 이후 주석해제 예정
    // mapStore.hideMarkerByZoomLv()
  }
)

onMounted(async () => {
  await loadNaverMapsSDK()
  mapInstance.value = initMap()

  naver.maps.Event.addListener(mapInstance.value, 'click', (e: any) => {
    emit('map-click', { lat: e.coord.lat(), lng: e.coord.lng() })
  })

  naver.maps.Event.addListener(mapInstance.value, 'zoom_changed', (zoom: number) => {
    emit('zoom-changed', zoom)
  })

  emit('map-ready', mapInstance.value)
})

onBeforeUnmount(() => {
  mapListener.value.forEach((listener) => {
    naver.maps.Event.removeListener(listener)
  })
  if (mapInstance.value) {
    mapInstance.value.destroy()
    mapInstance.value = null
  }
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
