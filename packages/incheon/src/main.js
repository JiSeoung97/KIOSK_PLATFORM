import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// ⭐️ Shared 컴포넌트 & 토큰
import '@kiosk/shared'

// ⭐️ Shared 스타일 (명시적 import)
import '@kiosk/shared/style.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
