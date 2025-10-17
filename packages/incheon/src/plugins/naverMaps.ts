// src/plugins/naverMaps.ts

// ===== 1. SDK 로드 로직 =====
export const loadNaverMapsSDK = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    // 이미 로드되어 있으면 즉시 resolve
    if (window.naver?.maps) {
      resolve()
      return
    }

    const clientId = import.meta.env.VITE_NAVER_MAP_CLIENT_ID
    if (!clientId) {
      reject(new Error('VITE_NAVER_CLIENT_ID is not defined'))
      return
    }

    const script = document.createElement('script')
    script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${clientId}`
    script.async = true
    script.defer = true

    script.onload = () => {
      console.log('✅ 네이버 지도 SDK 로드 완료')
      resolve()
    }

    script.onerror = () => {
      console.error('❌ 네이버 지도 SDK 로드 실패')
      reject(new Error('Failed to load Naver Maps SDK'))
    }

    document.head.appendChild(script)
  })
}
