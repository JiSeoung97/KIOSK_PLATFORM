interface MapViewProps {
  center: { lat: number; lng: number }
  zoom: number
  markers?: Array<{
    position: { lat: number; lng: number }
    icon?: string
    title?: string
  }>
  polylines?: Array<{
    path: Array<{ lat: number; lng: number }>
    strokeColor: string
    strokeWeight: number
  }>
}

interface MapViewEmits {
  'map-ready': [map: any]
  'marker-click': [marker: naver.maps.Marker]
  'map-click': [latlng: { lat: number; lng: number }]
}

export { MapViewProps, MapViewEmits }
