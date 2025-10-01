<template>
  <div class="test-container">
    <h1>Shared 컴포넌트 테스트</h1>

    <div class="button-group">
      <Button variant="primary" size="kiosk" @click="handleClick"> 키오스크 버튼 </Button>

      <Button variant="secondary" size="lg"> 보조 버튼 </Button>

      <Button variant="ghost" size="md"> 고스트 버튼 </Button>
    </div>

    <div class="token-preview">
      <h2>Design Tokens 테스트</h2>
      <p>Primary Color: {{ tokens.colors.primary[500] }}</p>
      <p>Font Size XL: {{ tokens.typography.fontSize.xl }}</p>
    </div>
  </div>
</template>

<script setup>
import { Button, tokens } from '@kiosk/shared'

const handleClick = () => {
  alert('버튼이 클릭되었습니다!')
}
</script>

<style scoped>
.test-container {
  padding: 40px;
}

.button-group {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  margin-top: 20px;
}

.token-preview {
  margin-top: 40px;
  padding: 20px;
  background: #f5f5f5;
  border-radius: 8px;
}
</style>
