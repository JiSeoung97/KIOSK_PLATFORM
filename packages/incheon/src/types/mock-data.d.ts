declare global {
  interface Area {
    id: string
    name: string
    position: {
      lat: number
      lng: number
    }
    congestion: string
    count: number
    capacity: number
    floorInfo: string
    eastWest: string
    description: string
  }
  interface Element {
    id: string
    name: string
    position: {
      lat: number
      lng: number
    }
    floorInfo: string
    description: string
  }
}
export {}
