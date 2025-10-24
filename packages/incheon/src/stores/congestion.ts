import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'
// @ts-expect-error - mock-data2.js는 JavaScript 파일이므로 타입 선언 없음
import mockData2 from '@/mock/mock-data2.js'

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
  // Constants
  const CACHE_EXPIRY = 5 * 60 * 1000 // 5분 (밀리초)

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

  /**
   * 캐시 유효성 체크
   */
  const isCacheValid = computed<boolean>(() => {
    if (!lastUpdated.value) return false
    return Date.now() - lastUpdated.value.getTime() < CACHE_EXPIRY
  })

  /**
   * 혼잡도 레벨별 정렬 (veryhigh → high → medium → low)
   */
  const sortedByLevel = computed<CongestionData[]>(() => {
    if (!congestionData.value) return []
    const levelOrder = { veryhigh: 0, high: 1, medium: 2, low: 3, unknown: 4 }
    return [...congestionData.value].sort(
      (a, b) => levelOrder[a.congestionLevel] - levelOrder[b.congestionLevel]
    )
  })

  /**
   * 전체 게이트 수
   */
  const totalGateCount = computed<number>(() => {
    return congestionData.value?.length ?? 0
  })

  // Helper Functions

  /**
   * 환경별 API URL 반환
   * @returns API URL 또는 null (개발 환경 - Mock 데이터 사용)
   */
  function getApiUrl(): string | null {
    const mode = import.meta.env.VITE_ENV_MODE

    switch (mode) {
      case 'production':
      case 'prod':
        return 'https://api.urwiki.com/api/v1/airport/congestion/departure'
      case 'test':
      case 'dev':
        return 'https://wiki.urcode.link/api/v1/airport/congestion/departure'
      default:
        return null // 개발 환경 - Mock 데이터 사용
    }
  }

  /**
   * 대기시간 기준 혼잡도 레벨 계산
   * @param waitTime - 예상 대기시간 (분)
   * @returns 혼잡도 레벨
   */
  function calculateCongestionLevel(waitTime: number): CongestionData['congestionLevel'] {
    if (waitTime <= 6) return 'low' // 6분 이하 - 여유
    if (waitTime <= 8) return 'medium' // 8분 이하 - 보통
    if (waitTime <= 10) return 'high' // 10분 이하 - 혼잡
    return 'veryhigh' // 10분 초과 - 매우혼잡
  }

  /**
   * 현재 시간을 API 요청 포맷으로 변환
   * @returns YYYYMMDDHHmmss 형식 문자열
   */
  function formatCurrentDateTime(): string {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    const hours = String(now.getHours()).padStart(2, '0')
    const minutes = String(now.getMinutes()).padStart(2, '0')
    const seconds = String(now.getSeconds()).padStart(2, '0')
    return `${year}${month}${day}${hours}${minutes}${seconds}`
  }

  // Actions

  /**
   * 혼잡도 데이터 조회 (API 호출 또는 Mock)
   * - 5분 캐싱 지원
   * - API 실패 시 Mock 데이터로 Fallback
   */
  async function fetchCongestionData(): Promise<void> {
    // 캐시 유효하면 API 호출 안 함
    if (isCacheValid.value) {
      console.log('캐시 유효 - API 호출 생략')
      return
    }

    isLoading.value = true
    error.value = null

    try {
      const apiUrl = getApiUrl()

      if (!apiUrl) {
        // 개발 환경: Mock 데이터 사용
        console.log('개발 환경 - Mock 데이터 사용')
        const mockResponse = mockData2?.data[0]?.parsed_data?.body?.items?.item
        if (mockResponse) {
          congestionData.value = parseApiResponse(mockResponse)
          lastUpdated.value = new Date()
        }
        return
      }

      // API 호출
      const response = await axios.get(apiUrl, {
        params: {
          type: 'json',
          datetime: formatCurrentDateTime(),
        },
      })

      const apiData = response.data?.data?.parsed_data?.body?.items?.item

      if (!apiData || !Array.isArray(apiData)) {
        throw new Error('API 응답 데이터가 유효하지 않습니다')
      }

      congestionData.value = parseApiResponse(apiData)
      lastUpdated.value = new Date()
      console.log('혼잡도 API 데이터 로드 성공', congestionData.value)

    } catch (err) {
      console.warn('혼잡도 API 실패 - Mock 데이터 사용', err)
      error.value = err instanceof Error ? err : new Error('Unknown error')

      // Fallback to Mock
      const mockResponse = mockData2?.data[0]?.parsed_data?.body?.items?.item
      if (mockResponse) {
        congestionData.value = parseApiResponse(mockResponse)
        lastUpdated.value = new Date()
      }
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
    return apiData.map((item) => {
      const waitTime = Number(item.waitTime) || 0
      const waitLength = Number(item.waitlength) || 0

      // gateId 파싱: "DG1_E" → "1출국장 동편"
      const gateNumber = parseGateId(item.gateId)

      // 혼잡도 레벨 계산
      const congestionLevel = calculateCongestionLevel(waitTime)

      // occurrtime 파싱: "20250718143300" → Date
      const updatedAt = parseOccurrTime(item.occurrtime)

      return {
        gateId: item.gateId,
        gateNumber,
        terminal: item.terminalid,
        waitTime,
        waitLength,
        congestionLevel,
        updatedAt,
        // location은 나중에 mock-data.js와 매핑 시 추가 가능
      }
    })
  }

  /**
   * gateId 파싱: "DG1_E" → "1출국장 동편"
   * @param gateId - API 게이트 ID (예: "DG1_E", "DG2_W")
   * @returns 한글 게이트 이름
   */
  function parseGateId(gateId: string): string {
    const match = gateId.match(/DG(\d+)_([EW])/)
    if (!match) return gateId

    const number = match[1]
    const direction = match[2] === 'E' ? '동편' : '서편'
    return `${number}출국장 ${direction}`
  }

  /**
   * occurrtime 파싱: "20250718143300" → Date
   * @param occurrtime - API 시간 문자열 (YYYYMMDDHHmmss)
   * @returns Date 객체
   */
  function parseOccurrTime(occurrtime: string): Date {
    if (!occurrtime || occurrtime.length !== 14) return new Date()

    const year = parseInt(occurrtime.substring(0, 4))
    const month = parseInt(occurrtime.substring(4, 6)) - 1 // 0-based
    const day = parseInt(occurrtime.substring(6, 8))
    const hours = parseInt(occurrtime.substring(8, 10))
    const minutes = parseInt(occurrtime.substring(10, 12))
    const seconds = parseInt(occurrtime.substring(12, 14))

    return new Date(year, month, day, hours, minutes, seconds)
  }

  function clearData(): void {
    congestionData.value = null
    lastUpdated.value = null
    error.value = null
  }

  /**
   * 캐시 초기화
   */
  function clearCache(): void {
    lastUpdated.value = null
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
    isCacheValid,
    sortedByLevel,
    totalGateCount,

    // Actions
    fetchCongestionData,
    updateCongestion,
    parseApiResponse,
    calculateCongestionLevel,
    clearData,
    clearCache,
  }
})
