/// <reference types="vite/client" />
/// <reference path="./naver-maps.d.ts" />

declare global {
  interface ImportMetaEnv {
    // Naver Maps API
    readonly VITE_NAVER_MAP_CLIENT_ID: string
    readonly VITE_API_BASE_URL: string

    // 추가 환경 변수는 여기에
    // readonly VITE_XXX: string
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv
  }
}

export {}
