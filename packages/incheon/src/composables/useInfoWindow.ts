import { useMapStore } from '@/stores/map'
import { useLanguageStore } from '@/stores/language'
import { useCongestionStore } from '@/stores/congestion'
import { useLocationStore } from '@/stores/location'

export function useInfowindow() {
  let mapStore: ReturnType<typeof useMapStore> | null = null
  let languageStore: ReturnType<typeof useLanguageStore> | null = null
  let congestionStore: ReturnType<typeof useCongestionStore> | null = null
  let locationStore: ReturnType<typeof useLocationStore> | null = null

  const infoData = () => {
    if (mapStore) mapStore = useMapStore()
    if (languageStore) languageStore = useLanguageStore()
    if (congestionStore) congestionStore = useCongestionStore()
    if (locationStore) locationStore = useLocationStore()
  }

  const congestionColor = (congestion: string): string[] => {
    let borderColor: string = ''
    let conLevel: string = ''
    if (languageStore?.languageDatas)
      switch (congestion) {
        case 'low':
          borderColor = '#32a1ff'
          conLevel = languageStore?.languageDatas['low']
          break
        case 'medium':
          borderColor = '#00c73c'
          conLevel = languageStore?.languageDatas['medium']
          break
        case 'high':
          borderColor = '#ff823f'
          conLevel = languageStore?.languageDatas['high']
          break
        case 'veryhigh':
          borderColor = '#ff5959'
          conLevel = languageStore?.languageDatas['veryhigh']
          break
        default:
          borderColor = '#4CAF50'
          conLevel = languageStore?.languageDatas['low']
      }
    return [borderColor, conLevel]
  }

  const departureContents = (index: number) => {
    if (!congestionStore?.congestionData) return
    if (!locationStore?.userPosition) return
    if (!mapStore?.departures[index]) return
    const departurePosition = {
      lat: mapStore.departures[index].getPosition().lat(),
      lng: mapStore.departures[index].getPosition().lng(),
    }
    const userPosition = {
      lat: locationStore.userPosition.lat,
      lng: locationStore.userPosition.lng,
    }
    const congestionData = congestionColor(congestionStore?.congestionData[index].congestionLevel)
    return `<div class="info-window" style="border-color:${congestionData[0]}"> 
        <h3 style="text-align:center; margin-bottom:5px">
        ${languageStore?.languageDatas.departurehall} 
        </h3> 
        <p><span class="status ' 
        areaData.congestion 
        '"></span>
        ${congestionStore.congestionData[index].waitTime} 
        ${languageStore?.languageDatas['minute']}
        </p>
        <p style = "color:#21212280">
        ${languageStore?.languageDatas['distance']}
        : 
        ${locationStore?.calculateDistance(userPosition, departurePosition)} 
        m</p>
        </div>`
  }

  const createdepartureInfoWindow = () => {
    if (!mapStore?.departures) return
    mapStore.departures.forEach((departure, index) => {
      if (!congestionStore?.congestionData) return
      const departureInfo = new naver.maps.InfoWindow({
        content: departureContents(index),
        maxWidth: 300,
        backgroundColor: '#fff',
        borderColor: congestionColor(congestionStore?.congestionData[index].congestionLevel)[0],
        borderWidth: 0,
        disableAnchor: false,
      })
      mapStore?.infoWindows.push({ marker: departure, infoWindow: departureInfo })
    })
  }
  return {
    init: () => {
      infoData()
      createdepartureInfoWindow()
    },
  }
}
