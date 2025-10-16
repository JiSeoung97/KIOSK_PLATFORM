<template>
  <div class="kiosk-list-container">
    <header class="list-header">
      <h1>인천공항 키오스크 선택</h1>
      <p class="subtitle">테스트할 키오스크를 선택하세요</p>
    </header>
    <!-- <div class="quick-links">
      <router-link to="/congestion" class="quick-link-btn"> 📍 혼잡도 지도 보기 </router-link>
    </div> -->
    <div class="kiosk-grid">
      <div v-for="num in 8" :key="`kiosk-${num}`" class="kiosk-card" @click="goToKiosk(num)">
        <div class="kiosk-icon">
          <span class="kiosk-number">{{ num }}</span>
        </div>
        <h3>키오스크 {{ num }}번</h3>
        <p class="kiosk-location">제{{ Math.ceil(num / 4) }}터미널</p>
      </div>
    </div>

    <!-- <div class="test-links">
      <router-link to="/test-shared" class="test-link"> 🎨 디자인 시스템 테스트 </router-link>
    </div> -->
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToKiosk = (num) => {
  router.push(`/${num}`)
}
</script>

<style scoped>
.kiosk-list-container {
  min-height: 100vh;
  padding: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.list-header {
  text-align: center;
  color: white;
  margin-bottom: 50px;
}

.list-header h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
}

.subtitle {
  font-size: 1.2rem;
  opacity: 0.9;
}

.quick-links {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 40px;
}

.quick-link-btn {
  padding: 16px 32px;
  background-color: var(--primary);
  color: var(--bg-white);
  text-decoration: none;
  border-radius: 12px;
  font-size: 18px;
  font-weight: 600;
  transition: all 0.3s;
}

.quick-link-btn:hover {
  background-color: var(--primary-hover);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(50, 161, 255, 0.3);
}

.kiosk-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.kiosk-card {
  background: white;
  border-radius: 15px;
  padding: 30px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.kiosk-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.kiosk-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.kiosk-number {
  font-size: 2rem;
  font-weight: bold;
  color: white;
}

.kiosk-card h3 {
  font-size: 1.3rem;
  margin-bottom: 10px;
  color: #333;
}

.kiosk-location {
  color: #666;
  font-size: 0.9rem;
}

.test-links {
  text-align: center;
  margin-top: 60px;
}

.test-link {
  display: inline-block;
  padding: 15px 30px;
  background: white;
  color: #667eea;
  text-decoration: none;
  border-radius: 30px;
  font-weight: bold;
  transition: all 0.3s ease;
}

.test-link:hover {
  transform: scale(1.05);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}
</style>
