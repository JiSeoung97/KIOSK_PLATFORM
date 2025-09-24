# Kiosk Platform

Multi-region Kiosk Web Platform for B2B services

## 🎯 Overview

키오스크 웹 플랫폼은 다양한 지역에서 사용할 수 있는 확장 가능한 B2B 서비스 플랫폼입니다.

### 지원 지역
- **인천공항**: 혼잡도 및 탑승구 정보 제공
- **동성로**: 상권 정보 제공 (개발 예정)
- **광주**: 지역 서비스 (개발 예정)

## 📦 Project Structure

```
kiosk-platform/
├── packages/
│   ├── shared/          # 공통 컴포넌트 및 유틸리티
│   ├── incheon/        # 인천공항 애플리케이션
│   ├── dongseongro/    # 동성로 애플리케이션
│   └── gwangju/        # 광주 애플리케이션
├── pnpm-workspace.yaml # Monorepo 설정
└── package.json        # 루트 패키지 설정
```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18.0.0
- PNPM >= 10.0.0

### Installation

```bash
# PNPM 설치 (전역)
npm install -g pnpm

# 의존성 설치
pnpm install
```

### Development

```bash
# 모든 패키지 동시 실행
pnpm dev

# 특정 지역 앱만 실행
pnpm dev:incheon      # 인천공항 (http://localhost:3001)
pnpm dev:dongseongro  # 동성로 (http://localhost:3002)
pnpm dev:gwangju      # 광주 (http://localhost:3003)

# Storybook 실행 (컴포넌트 문서)
pnpm storybook        # http://localhost:6006
```

### Build

```bash
# 모든 패키지 빌드
pnpm build

# 특정 패키지만 빌드
pnpm --filter @kiosk/incheon build
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: Vue 3 (Composition API)
- **State Management**: Pinia
- **Router**: Vue Router 4
- **UI Components**: Radix Vue
- **Styling**: Tailwind CSS + SCSS
- **Build Tool**: Vite

### Infrastructure
- **Package Manager**: PNPM (Monorepo)
- **Testing**: Vitest
- **Documentation**: Storybook
- **Deployment**: AWS Amplify

## 📋 Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | 모든 패키지 개발 서버 실행 |
| `pnpm build` | 모든 패키지 빌드 |
| `pnpm test` | 테스트 실행 |
| `pnpm lint` | ESLint 실행 |
| `pnpm format` | Prettier 포맷팅 |
| `pnpm storybook` | Storybook 실행 |

## 📝 Linear Issues

- **Project**: Kiosk_platform
- **Team**: Inofriends
- **Current Milestone**: M1 Foundation Setup (INO-317)

## 👥 Contributors

- **Lead**: Yoon JongHo
- **Frontend**: Park JiSeung

## 📄 License

UNLICENSED (Private Project)

---

© 2025 Inofriends. All rights reserved.