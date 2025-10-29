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
  interface CongestionData {
    gateId: string
    gateNumber: string
    terminal: string
    waitTime: number
    waitLength: number
    congestionLevel: 'low' | 'medium' | 'high' | 'veryhigh' | 'unknown'
    location?: {
      lat: number
      lng: number
    }
    updatedAt: Date
    isBest: boolean
    isSmartPass: boolean
  }
}
export {}
