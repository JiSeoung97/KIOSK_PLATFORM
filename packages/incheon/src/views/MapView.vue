<script setup lang="ts">
import { ref, onMounted, watch, onBeforeUnmount } from 'vue'
import { loadNaverMapsSDK } from '@/plugins/naverMaps'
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
const mapListener = ref<naver.maps.MapEventListener[]>([])
const mapInstance = ref<naver.maps.Map | null>(null)
const markers = ref<{
  departureMarker: naver.maps.Marker[]
  zoomMarker: naver.maps.Marker[]
  elementMarker: naver.maps.Marker[]
  userMarker: naver.maps.Marker[]
  boardingMarker: naver.maps.Marker[]
}>({
  departureMarker: [],
  zoomMarker: [],
  elementMarker: [],
  userMarker: [],
  boardingMarker: [],
})
const polylines = ref<naver.maps.Polyline[]>([])
const zoomLv = ref<number>()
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
    })
    mapListener.value.push(markerClick)
    switch (markerInfo.title) {
      case 'departure':
        markers.value.departureMarker.push(marker)
        break
      case 'boarding':
        markers.value.boardingMarker.push(marker)
        break
      case 'user':
        markers.value.userMarker.push(marker)
        break
      case 'zoom':
        markers.value.zoomMarker.push(marker)
        break
      case 'element':
        markers.value.elementMarker.push(marker)
        break
    }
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
const createPolyline = (
  newPolylines: Array<{
    path: [naver.maps.LatLng, naver.maps.LatLng]
    strokeColor: string
    strokeWeight: number
  }>
) => {
  newPolylines.forEach((polyline) => {
    let newPolyline = new naver.maps.Polyline({
      map: mapInstance.value,
      path: polyline.path,
      clickable: false,
      strokeColor: polyline.strokeColor,
      strokeOpacity: 0.1,
      strokeWeight: polyline.strokeWeight,
      strokeLineCap: 'butt',
    })
    polylines.value.push(newPolyline)
  })
}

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
watch(
  () => props.polylines,
  (polylines) => {
    if (polylines) {
      createPolyline(polylines)
    }
  }
)
onMounted(async () => {
  await loadNaverMapsSDK()
  mapInstance.value = initMap()

  naver.maps.Event.addListener(mapInstance.value, 'click', (e: any) => {
    emit('map-click', { lat: e.coord.lat(), lng: e.coord.lng() })
  })

  naver.maps.Event.addListener(mapInstance.value, 'zoom_changed', () => {
    zoomLv.value = mapInstance.value.getZoom()
    emit('zoom-changed', zoomLv.value)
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
