import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// ⭐️ Shared 컴포넌트 & 토큰
import '@kiosk/shared'

// ⭐️ Shared 스타일 (명시적 import)
// import '@kiosk/shared/style.css'

// ⭐️ incheon color (명시적 import)
import '@/assets/color.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

window.navermap_authFailure = function () {
  console.error('❌ 네이버 지도 API 인증 실패')
  alert('네이버 지도 API 인증에 실패했습니다 \nAPI키를 확인해주세요')
}
