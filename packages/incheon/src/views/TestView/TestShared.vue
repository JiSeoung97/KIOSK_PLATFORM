<template>
  <div class="test-container">
    <h1>Button 컴포넌트 테스트</h1>

    <!-- Variants 테스트 -->
    <section class="test-section">
      <h2>1. Variants (종류)</h2>
      <div class="button-group">
        <Button variant="primary" size="md" @click="handleClick('Primary')">
          Primary Button
        </Button>
        <Button variant="secondary" size="md" @click="handleClick('Secondary')">
          Secondary Button
        </Button>
        <Button variant="ghost" size="md" @click="handleClick('Ghost')">
          Ghost Button
        </Button>
      </div>
    </section>

    <!-- Sizes 테스트 -->
    <section class="test-section">
      <h2>2. Sizes (크기)</h2>
      <div class="button-group">
        <Button variant="primary" size="sm">Small</Button>
        <Button variant="primary" size="md">Medium</Button>
        <Button variant="primary" size="lg">Large</Button>
        <Button variant="primary" size="kiosk">Kiosk</Button>
      </div>
    </section>

    <!-- States 테스트 -->
    <section class="test-section">
      <h2>3. States (상태)</h2>
      <div class="button-group">
        <Button variant="primary" size="md">Normal</Button>
        <Button variant="primary" size="md" :disabled="true">Disabled</Button>
        <Button variant="primary" size="md" :full-width="false">Auto Width</Button>
      </div>
      <div class="button-full">
        <Button variant="primary" size="md" :full-width="true">Full Width</Button>
      </div>
    </section>

    <!-- 모든 조합 테스트 -->
    <section class="test-section">
      <h2>4. 전체 조합 테스트</h2>
      
      <h3>Primary Buttons</h3>
      <div class="button-group">
        <Button variant="primary" size="sm">Small</Button>
        <Button variant="primary" size="md">Medium</Button>
        <Button variant="primary" size="lg">Large</Button>
        <Button variant="primary" size="kiosk">Kiosk</Button>
      </div>

      <h3>Secondary Buttons</h3>
      <div class="button-group">
        <Button variant="secondary" size="sm">Small</Button>
        <Button variant="secondary" size="md">Medium</Button>
        <Button variant="secondary" size="lg">Large</Button>
        <Button variant="secondary" size="kiosk">Kiosk</Button>
      </div>

      <h3>Ghost Buttons</h3>
      <div class="button-group">
        <Button variant="ghost" size="sm">Small</Button>
        <Button variant="ghost" size="md">Medium</Button>
        <Button variant="ghost" size="lg">Large</Button>
        <Button variant="ghost" size="kiosk">Kiosk</Button>
      </div>
    </section>

    <!-- CSS Variables 확인 -->
    <section class="test-section">
      <h2>5. CSS Variables 확인</h2>
      <div class="token-preview">
        <h3>Design Tokens</h3>
        <div class="token-grid">
          <div class="token-item">
            <strong>Primary Color:</strong>
            <span>{{ tokens.colors.primary[500] }}</span>
            <div class="color-box" :style="{ background: tokens.colors.primary[500] }"></div>
          </div>
          <div class="token-item">
            <strong>Font Size XL:</strong>
            <span>{{ tokens.typography.fontSize.xl }}</span>
          </div>
          <div class="token-item">
            <strong>Font Size Kiosk:</strong>
            <span>{{ tokens.typography.fontSize.kiosk }}</span>
          </div>
          <div class="token-item">
            <strong>Spacing 4:</strong>
            <span>{{ tokens.spacing[4] }}</span>
          </div>
          <div class="token-item">
            <strong>Border Radius MD:</strong>
            <span>{{ tokens.borderRadius.md }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 개발자 도구 안내 -->
    <section class="test-section dev-guide">
      <h2>6. 개발자 도구 확인 방법</h2>
      <ol>
        <li><strong>F12</strong> 눌러서 개발자 도구 열기</li>
        <li><strong>Elements</strong> 탭에서 버튼 선택</li>
        <li><strong>Styles</strong> 패널에서 <code>var(--color-primary-500)</code> 확인</li>
        <li><strong>Computed</strong> 탭에서 실제 적용된 값 확인</li>
        <li><strong>:root</strong> 선택해서 모든 CSS Variables 확인</li>
      </ol>
      <p class="highlight">✅ CSS Variables가 보이면 성공!</p>
    </section>
  </div>
</template>

<script setup>
import { Button, tokens } from '@kiosk/shared'

const handleClick = (type) => {
  alert(`${type} 버튼이 클릭되었습니다!`)
}
</script>

<style scoped>
/* ========================================
   ⭐ 테스트 페이지 스크롤 활성화
   ======================================== */
:global(html),
:global(body) {
  overflow: auto !important;
  height: auto !important;
}

/* ========================================
   기존 스타일
   ======================================== */
.test-container {
  padding: 60px 40px;
  max-width: 1400px;
  margin: 0 auto;
  min-height: 100vh;
}

h1 {
  font-size: 48px;
  margin-bottom: 40px;
  color: #001A33;
}

.test-section {
  margin-bottom: 60px;
  padding: 30px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

h2 {
  font-size: 32px;
  margin-bottom: 20px;
  color: #0054A6;
}

h3 {
  font-size: 24px;
  margin-top: 30px;
  margin-bottom: 15px;
  color: #333;
}

.button-group {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.button-full {
  margin-top: 20px;
}

.token-preview {
  padding: 30px;
  background: #F5F7FA;
  border-radius: 12px;
  border: 2px solid #E6F2FF;
}

.token-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.token-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 15px;
  background: white;
  border-radius: 8px;
  border: 1px solid #E0E0E0;
}

.token-item strong {
  color: #333;
  font-size: 16px;
}

.token-item span {
  color: #666;
  font-family: monospace;
  font-size: 14px;
}

.color-box {
  width: 100%;
  height: 40px;
  border-radius: 4px;
  border: 1px solid #ccc;
  margin-top: 8px;
}

.dev-guide {
  background: #FFF9E6;
  border: 2px solid #FFD700;
}

.dev-guide ol {
  margin-left: 20px;
  line-height: 2;
  font-size: 18px;
}

.dev-guide code {
  background: #333;
  color: #FFD700;
  padding: 2px 8px;
  border-radius: 4px;
  font-family: monospace;
}

.highlight {
  margin-top: 20px;
  padding: 15px;
  background: #D4EDDA;
  border: 2px solid #28A745;
  border-radius: 8px;
  font-size: 20px;
  font-weight: bold;
  color: #155724;
}
</style>
