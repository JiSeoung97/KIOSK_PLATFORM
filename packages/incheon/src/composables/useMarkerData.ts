// 추후 mock-data 마이그레이션 작업 끝나면 수정 예정 일단 읽어오기는 함.
// @ts-ignore
import mockData from '@/mock/mock-data.js'
import { ref } from 'vue'

export const useMarkerData = (() => {
  let departures: Area[]
  let elements: Element[]
  let boardingGates: Area[]
  const markers = ref<
    {
      position: { lat: number; lng: number }
      icon?: string
      title: 'departure' | 'boarding' | 'element' | 'user' | 'zoomOut'
    }[]
  >([])
  const boardingNum = ref<number | null>(null)

  const markerData = () => {
    departures = mockData.buildings[0].areas
    boardingGates = mockData.buildings[1].areas
    elements = mockData.elements.areas
    boardingNum.value = Number(sessionStorage.getItem('boardingNum'))
  }
  const departureMarkerIcon = (index: number) => {
    const departureNum = Math.floor(index / 2) + 1
    if (index % 2 == 0) {
      return (
        '<div class = "markerIcon"style="display:flex ;transform: translateX(-50%);z-index :11;flex-direction:row;align-items: center; justify-content:center;height: 2.5rem;width:auto;margin-top:10px"><span style="display:flex;flex-direction:row;height:2rem;width:2rem;font-size:0.875rem;align-items: center; justify-content:center">' +
        '서쪽' +
        '</span>' +
        '<div style="display:flex ;background-color:#fff;padding-top:2px;flex-direction: column;width: 2.6rem; height: 2.6rem;color:#056CFE;align-items: center; justify-content:center;border:0.848px solid #BDBDBD ; border-radius: 50%;font-size:1rem;border-color:#BDBDBD"><img class ="markerImg" src="/src/assets/images/flight_blue.svg" style="height:0.875rem;margin-right:1px;">' +
        departureNum +
        '</div></div>'
      )
    } else {
      return (
        '<div style="display:flex ;flex-direction:row;transform: translateX(-50%);align-items: center;z-index :11; justify-content:cente;margin-top:10px;width:5rem"><div style="display:flex ;background-color:#fff;width: 2.6rem !important; height: 2.6rem;padding-top:2px;flex-direction: column; border-radius: 50%;font-size:1rem;color:;align-items: center;color:#056CFE; justify-content:center;border:0.848px solid #BDBDBD"><img class ="markerImg" src="/src/assets/images/flight_blue.svg" style="height:0.875rem;margin-right:1px">' +
        departureNum +
        '</div><span style="display:flex;flex-direction:row;height:2rem;weight:auto;font-size:0.875rem;align-items: center; justify-content:center">' +
        '동쪽' +
        '</span></div>'
      )
    }
  }
  const zoomOutIcon = (index: number) => {
    const departureNum = Math.floor(index / 2) + 1
    return (
      '<div style="display:flex;z-index:1;transform: translateX(-50%);flex-direction: column;align-items: center;justify-content:center "><div style="display:flex ;background-color:#fff;width: 2.5rem; height: 2.5rem;padding-top:2px;flex-direction: column; border-radius: 1.25rem 1.25rem 1.25rem 1.25rem;font-size:1rem;color:;align-items: center;color:#056CFE; justify-content:center;border:0.848px solid #BDBDBD"><img class ="markerImg" src="/src/assets/images/flight_blue.svg" style="height:0.875rem;margin-right:1px">' +
      departureNum +
      '</div><span style="display:flex;flex-direction:row;height:auto;weight:auto;font-size:0.875rem;align-items: center; justify-content:center">' +
      '출국장' +
      '</span></div>'
    )
  }

  const calculateMidPoint = (
    positon1: { lat: number; lng: number },
    position2: { lat: number; lng: number }
  ) => {
    const lat1 = positon1.lat
    const lat2 = position2.lat
    const lng1 = positon1.lng
    const lng2 = position2.lng

    const resultLat = Math.round(((lat1 + lat2) / 2) * 10000000) / 10000000
    const resultLng = Math.round(((lng1 + lng2) / 2) * 10000000) / 10000000
    return { lat: resultLat, lng: resultLng }
  }

  const elementIcon = (element: {
    id: string
    name: string
    position: { lat: number; lng: number }
    floorInfo: string
    description: string
  }) => {
    const name = element.name.split(' ')[1]

    let icon
    switch (name) {
      case '환전소':
        icon =
          '<div style="display:flex;width:24px; height:24px; border:1px solid #ffffff; background-color: #96B3F2;justify-content:center;text-align:center;align-items:center;border-radius:50%; font-size:12px;color: #FFFFFF">₩</div>'
        break
      case '도시락':
      case '로밍센터':
        icon =
          '<div style="display:flex;width:24px; height:24px; border:1px solid #ffffff; background-color: #8B99AC;justify-content:center;align-items:center; border-radius:50%; font-size:12px;color: #FFFFFF"><img src="/src/assets/images/roam.svg" style="width:90%;height:90%;border-radius:50%"></div>'
        break
      case '식당가':
        icon =
          '<div style="display:flex;width:24px; height:24px; border:1px solid #ffffff; background-color: #EF864F;justify-content:center;align-items:center; border-radius:50%; font-size:12px;color: #FFFFFF"><img src="/src/assets/images/food_court.svg" style="width:70%;height:70%;border-radius:50%"></div>'
        break
      case '인도장':
        icon =
          '<div style="display:flex;width:24px; height:24px; border:1px solid #ffffff; background-color: #F3B239;justify-content:center;align-items:center; border-radius:50%; font-size:12px;color: #FFFFFF"><img src="/src/assets/images/dutyFree.svg" style="width:70%;height:70%;border-radius:50%"></div>'
        break
      default:
        icon =
          '<div style="display:flex;width:24px; height:24px; border:1px solid #ffffff; background-color: #808080;justify-content:center;align-items:center; border-radius:50%; font-size:12px;color: #FFFFFF">?</div>'
        break
    }
    return icon
  }

  const departureMarker = () => {
    departures.forEach((departure, index) => {
      const USE_DEPARTURE = 10 // 현재 사용중인 출국장 수
      if (index < USE_DEPARTURE) {
        markers.value.push({
          position: departure.position,
          title: 'departure',
          icon: departureMarkerIcon(index),
        })
        if (index % 2 == 0) {
          markers.value.push({
            position: calculateMidPoint(departures[index].position, departures[index + 1].position),
            title: 'zoomOut',
            icon: zoomOutIcon(index),
          })
        }
      }
    })
  }

  const boardingMarker = () => {
    boardingGates.forEach((boardingGate) => {
      if (boardingGate.name == `탑승게이트${boardingNum.value}`)
        markers.value.push({
          position: boardingGate.position,
          title: 'boarding',
          icon: '<div style="display:flex;width:24px; height:24px; border:1px solid #ffffff; background-color: #056CFE;justify-content:center;align-items:center; border-radius:50%; font-size:12px;color: #FFFFFF">G</div>',
        })
    })
  }

  const elementMarker = () => {
    elements.forEach((element) => {
      markers.value.push({
        position: element.position,
        title: 'element',
        icon: elementIcon(element),
      })
    })
  }
  // 외부에서 boardingNum이 수정되면 boardingMarker생성
  const updateBoardingMarker = (num: number) => {
    boardingNum.value = num
    markers.value = markers.value.filter((m) => m.title !== 'boarding')
    boardingMarker()
  }
  const init = () => {
    markers.value = []
    markerData()
    departureMarker()
    boardingMarker()
    elementMarker()
    return markers.value
  }
  return { markers, init, updateBoardingMarker }
})()
