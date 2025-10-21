import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * 혼잡도 데이터 모델
 */

// API 응답형태
export interface ApiCongestionResponse {
  gateId: string
  occurrtime: string
  terminalid: string
  waitlength: string
  waitTime: string
  tmp: string
}

// store에서 사용할 정제된 데이터구조
export interface CongestionData {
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
}

/**
 * 혼잡도 데이터 관리 Store
 * - 출국장 게이트별 혼잡도 정보 관리
 * - API 데이터 패칭 및 캐싱
 * - Mock 데이터 Fallback 지원
 */

export const useCongestionStore = defineStore('congestion', () => {
  // state
  const congestionData = ref<CongestionData[] | null>(null)
  const lastUpdated = ref<Date | null>(null)
  const isLoading = ref<boolean>(false)
  const error = ref<Error | null>(null)

  // getters
  const hasData = computed<boolean>(() => {
    return congestionData.value !== null && congestionData.value.length > 0
  })

  const getGateById = computed(() => {
    return (gateId: string): CongestionData | undefined => {
      if (!congestionData.value) return undefined
      return congestionData.value.find((gate) => gate.gateId === gateId)
    }
  })

  const getGatesByLevel = computed(() => {
    return (level: CongestionData['congestionLevel']): CongestionData[] => {
      if (!congestionData.value) return []
      return congestionData.value.filter((gate) => gate.congestionLevel === level)
    }
  })

  const getGatesByTerminal = computed(() => {
    return (terminalId: string): CongestionData[] => {
      if (!congestionData.value) return []
      return congestionData.value.filter((gate) => gate.terminal === terminalId)
    }
  })

  // Actions
  async function fetchCongestionData(): Promise<void> {
    // TODO: INO-394에서 구현
    // - API 호출
    // - ApiCongestionResponse[] → CongestionData[] 변환
    // - mock-data.js와 매핑하여 location 추가
    isLoading.value = true
    try {
      // const apiResponse = await congestionAPI.getCongestionData()
      // const parsedData = parseApiResponse(apiResponse)
      // congestionData.value = parsedData
      // lastUpdated.value = new Date()
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Unknown error')
    } finally {
      isLoading.value = false
    }
  }

  function updateCongestion(newData: CongestionData[]): void {
    congestionData.value = newData
    lastUpdated.value = new Date()
  }

  /**
   * API 응답을 Store 데이터로 변환
   * @param apiData - API 응답 원본 데이터
   * @returns 정제된 혼잡도 데이터
   */
  function parseApiResponse(apiData: ApiCongestionResponse[]): CongestionData[] {
    // TODO: INO-394에서 구현
    // - waitTime 문자열 → 숫자 변환
    // - congestionLevel 계산
    // - gateNumber 변환 (DG1_E → "1출국장 동편")
    // - location 매핑 (mock-data.js에서)
    // - occurrtime → Date 변환
    return []
  }

  function clearData(): void {
    congestionData.value = null
    lastUpdated.value = null
    error.value = null
  }

  return {
    // State
    congestionData,
    lastUpdated,
    isLoading,
    error,

    // Getters
    hasData,
    getGateById,
    getGatesByLevel,
    getGatesByTerminal,

    // Actions
    fetchCongestionData,
    updateCongestion,
    parseApiResponse,
    clearData,
  }
})
