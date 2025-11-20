import { useMapStore } from '@/stores/map'
import { useLocationStore } from '@/stores/location'

export function usePolyline() {
  let mapStore: ReturnType<typeof useMapStore> | null = null
  let locationStore: ReturnType<typeof useLocationStore> | null = null
  const dataUpdate = () => {
    if (!mapStore) {
      mapStore = useMapStore()
    }
    if (!locationStore) {
      locationStore = useLocationStore()
    }
  }

  const createDeparturePolylines = () => {
    if (mapStore?.departures) {
      for (let i = 0; i < mapStore?.departures.length; i += 2) {
        const polyline = new naver.maps.Polyline({
          map: null,
          path: [mapStore.departures[i].getPosition(), mapStore.departures[i + 1].getPosition()],
          clickable: false,
          strokeColor: '#056CFE1A',
          strokeOpacity: 1,
          strokeWeight: 40,
          strokeLineCap: 'butt',
        })
        if (locationStore?.departurePolylines) {
          locationStore.departurePolylines.push(polyline)
        }
      }
    }
  }

  const createUserPolyline = () => {
    if (locationStore?.userPosition && mapStore?.selectedMarker) {
      const userPosition = new naver.maps.LatLng(
        locationStore?.userPosition?.lat,
        locationStore?.userPosition?.lng
      )

      const polyline = new naver.maps.Polyline({
        map: mapStore?.mapInstance,
        path: [mapStore?.selectedMarker?.getPosition(), userPosition],
        clickable: false,
        strokeColor: '#2E90FA',
        strokeWeight: 1,
        strokeOpacity: 1,
        strokeLineCap: 'butt',
        strokeStyle: 'longdash',
      })
      locationStore.userPolyline = polyline
    }
  }
  const boardingPolyline = () => {
    if (!mapStore?.boardingMarker) return
    if (locationStore?.userPosition) {
      const polyline = new naver.maps.Polyline({
        map: mapStore?.mapInstance,
        path: [
          mapStore?.boardingMarker?.getPosition(),
          new naver.maps.LatLng(locationStore?.userPosition?.lat, locationStore?.userPosition?.lng),
        ],
        clickable: false,
        strokeColor: '#2E90FA',
        strokeWeight: 1,
        strokeOpacity: 1,
        strokeLineCap: 'butt',
        strokeStyle: 'longdash',
      })
      locationStore.boardingPolyline = polyline
    }
  }

  return {
    init: () => {
      dataUpdate()
      createDeparturePolylines()
      createUserPolyline()
      boardingPolyline()
    },
    boardingPolyline,
  }
}
