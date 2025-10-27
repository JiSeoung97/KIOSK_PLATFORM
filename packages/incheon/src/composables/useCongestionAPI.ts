import { ref } from 'vue'
import axios from 'axios'
// @ts-expect-error - mock-data2.js는 JavaScript 파일이므로 타입 선언 없음
import mockData2 from '@/mock/mock-data2.js'
import type { ApiCongestionResponse } from '@/stores/congestion'

/**
 * 혼잡도 API 통신 Composable (인천공항 전용)
 * - API 호출 및 에러 핸들링
 * - 환경별 엔드포인트 분기
 * - Mock 데이터 Fallback
 */
export function useCongestionAPI() {
  // State
  const loading = ref<boolean>(false)
  const error = ref<Error | null>(null)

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

  /**
   * Mock 데이터 반환
   * @returns Mock 혼잡도 데이터 배열
   */
  function getMockData(): ApiCongestionResponse[] {
    return mockData2?.data[0]?.parsed_data?.body?.items?.item || []
  }

  /**
   * 혼잡도 API 호출
   * - 개발 환경: Mock 데이터 반환
   * - API 실패: Mock 데이터 Fallback
   * @returns 원시 API 데이터 (변환 전)
   */
  async function fetchCongestion(): Promise<ApiCongestionResponse[]> {
    loading.value = true
    error.value = null

    try {
      const apiUrl = getApiUrl()

      // 개발 환경: Mock 데이터 사용
      if (!apiUrl) {
        console.log('개발 환경 - Mock 데이터 사용')
        return getMockData()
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

      return apiData
    } catch (err) {
      console.warn('혼잡도 API 실패 - Mock 데이터 사용', err)
      error.value = err instanceof Error ? err : new Error('Unknown error')
      return getMockData()
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    fetchCongestion,
  }
}
