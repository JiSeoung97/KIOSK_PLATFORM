#!/usr/bin/env node

/**
 * Design Tokens → CSS Variables 자동 변환 스크립트
 * 
 * Figma Tokens Studio에서 export한 tokens.json을 
 * SCSS variables.scss 파일로 변환합니다.
 * 
 * 사용법:
 *   node scripts/tokens-to-css.js
 */

const fs = require('fs');
const path = require('path');

// 파일 경로
const tokensPath = path.join(__dirname, '../tokens.json');
const outputPath = path.join(__dirname, '../src/styles/variables.scss');

// tokens.json 읽기
const tokensData = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));

// Collection 1/Mode 1 추출
const tokens = tokensData['Collection 1/Mode 1'];

// SCSS 변수 생성
let scssContent = `/**
 * Design Tokens
 * 
 * Figma에서 자동 생성된 Design Tokens입니다.
 * 이 파일을 직접 수정하지 마세요!
 * 
 * 수정하려면: Figma → Tokens Studio 플러그인 → Export
 * 
 * 마지막 생성: ${new Date().toISOString()}
 */

:root {
`;

// Color Tokens 변환
console.log('🎨 Converting Color Tokens...');
scssContent += '\n  /* ========== Colors ========== */\n';

// Primary Colors
if (tokens.color?.primary) {
  scssContent += '\n  /* Primary */\n';
  Object.entries(tokens.color.primary).forEach(([key, token]) => {
    scssContent += `  --color-primary-${key}: ${token.value};\n`;
  });
}

// Semantic Colors
if (tokens.color) {
  scssContent += '\n  /* Semantic Colors */\n';
  ['success', 'error', 'warning'].forEach(name => {
    if (tokens.color[name]) {
      scssContent += `  --color-${name}: ${tokens.color[name].value};\n`;
    }
  });
}

// Spacing Tokens 변환
console.log('📏 Converting Spacing Tokens...');
scssContent += '\n  /* ========== Spacing (8px based) ========== */\n';

if (tokens.spacing) {
  Object.entries(tokens.spacing).forEach(([key, token]) => {
    scssContent += `  --spacing-${key}: ${token.value}px;\n`;
  });
}

// Font Size Tokens 변환
console.log('📝 Converting Font Size Tokens...');
scssContent += '\n  /* ========== Font Sizes ========== */\n';

if (tokens.fontSize) {
  Object.entries(tokens.fontSize).forEach(([key, token]) => {
    scssContent += `  --font-size-${key}: ${token.value}px;\n`;
  });
}

// 추가: 키오스크 특화 변수
scssContent += `
  /* ========== Kiosk Specific ========== */
  
  /* Touch Areas */
  --touch-min: 44px;
  --touch-target: 60px;
  --touch-large: 80px;
  
  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 300ms ease;
  --transition-slow: 500ms ease;
  
  /* Font Family */
  --font-family-primary: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
`;

scssContent += '}\n';

// SCSS 파일 저장
const outputDir = path.dirname(outputPath);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(outputPath, scssContent, 'utf8');

console.log('✅ CSS Variables 생성 완료!');
console.log(`📂 출력 경로: ${outputPath}`);
console.log('\n📊 생성된 변수:');
console.log(`   - Colors: ${Object.keys(tokens.color?.primary || {}).length + 3}개`);
console.log(`   - Spacing: ${Object.keys(tokens.spacing || {}).length}개`);
console.log(`   - Font Sizes: ${Object.keys(tokens.fontSize || {}).length}개`);
