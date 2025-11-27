# AS-IS (완료된 기능)

작성일: 2025-11-27

---

## ✅ 완료된 주요 기능

### 1. 지도 렌더링 및 초기화

**상태**: 완료
**파일**: `stores/daBeeoMap.ts`, `composables/useDabeeoMap.ts`

**구현 내용**:

- DabeeoMaps API 연동 완료
- 지도 초기화 로직 구현
- 지도 재렌더링 최적화 (0.3초 이내 로딩)
- 인천공항 제1여객터미널 지도 로드

**주요 코드**:

```typescript
// useDabeeoMap.ts
const init = async (container, options) => {
  const mapData = await client.getMapData()
  const map = new DabeeomapsMapObject(container, mapData)
  return map
}

const reRender = () => {
  // 기존 지도 제거 후 재생성
  mapObject.value?.destroy()
  mapObject.value = new DabeeomapsMapObject(...)
}
```

---

### 2. GPS 좌표 변환 ⭐⭐⭐

**상태**: 완료
**파일**: `stores/daBeeoMap.ts:488-542`

**구현 내용**:

- GPS 좌표(위도/경도) → 맵 좌표(x, y) 변환 로직 구현
- `mapInfo.buildings[0]` 에서 건물 corner 좌표 추출
- Linear Interpolation 방식으로 변환
- 실시간 위치 추적 가능

**변환 공식**:
dabeeoMap.ts 85 ~ 137번 line

---

### 3. 경로 찾기 (Direction) ⭐⭐⭐

**상태**: 완료
**파일**: `stores/daBeeoMap.ts:553-650`

**구현 내용**:

- 출발지 → 도착지 경로 찾기 API 호출
- 경로 정보 계산 (거리, 시간, 경유지)
- 단위 변환 (cm → m, ms → s)
- 경로 시각화 (폴리라인)

**주요 로직**:

```typescript
const findRoute = async (origin, destination) => {
  const route = await mapObject.value.route({
    origin: { x: origin.x, y: origin.y },
    destination: { x: dest.x, y: dest.y },
  });

  return {
    distance: route.totalDistance / 100, // cm → m
    time: route.totalTime / 1000, // ms → s
    viaPoints: route.viaPoints,
  };
};
```

**연동 컴포넌트**:

- `Navigate.vue`: 경로 정보 표시
- `RouteCard.vue`: 거리/시간 카드
- `PointCard.vue`: 출발지/도착지 카드

---

### 4. POI 검색

**상태**: 완료
**파일**: `views/SearchPOI.vue`, `stores/daBeeoMap.ts`

**구현 내용**:

- POI 키워드 검색 기능
- 검색 결과 목록 표시
- POI 선택 시 지도에 마커 표시
- 검색 히스토리 (로컬 스토리지)

**주요 컴포넌트**:

- `SearchPOI.vue`: 검색 페이지
- `POIList.vue`: 검색 결과 목록
- `POICard.vue`: POI 개별 카드
- `searchInput.vue`: 검색 입력

**흐름**:

```
SearchPOI.vue (검색)
    ↓
daBeeoMapStore.searchPOI(keyword)
    ↓
searchResults 저장
    ↓
POIList 렌더링
    ↓
POI 선택 → router.push('/map')
    ↓
MapView에서 마커 표시
```

---

### 5. 언어 전환 (다국어)

**상태**: 완료
**파일**: `stores/language.ts`, `stores/daBeeoMap.ts`

**구현 내용**:

- 4개 언어 지원 (한국어, 영어, 중국어, 일본어)
- 언어 선택 시 POI 제목 자동 변환
- Pinia persist로 언어 설정 유지
- InfoWindow, Navigate 등 모든 UI에 반영

**지원 언어**:

- `ko`: 한국어
- `en`: 영어 (English)
- `zh`: 중국어 (中文)
- `ja`: 일본어 (日本語)

**주요 로직**:

```typescript
// language.ts
const setLanguage = (lang) => {
  currentLanguage.value = lang;
};

// daBeeoMap.ts
const currentLanguagePOITitle = computed(() => {
  if (!selectedPOI.value) return "";
  return selectedPOI.value.title[currentLanguage] || selectedPOI.value.title.ko;
});
```

---

### 6. 혼잡도 정보 표시

**상태**: 완료
**파일**: `views/CongestionView.vue`, `stores/congestion.ts`

**구현 내용**:

- 탑승구별 혼잡도 레벨 표시
- 동편/서편 구분
- 색상 코딩 (빨강/주황/초록)
- QR 코드 연동

**컴포넌트**:

- `CongestionTable.vue`: 혼잡도 테이블
- `EastWest.vue`: 동편/서편 혼잡도
- `CongestionQRCard.vue`: QR 카드

---

### 7. BottomSheet 컴포넌트

**상태**: 완료 (드래그 기능 테스트 필요)
**파일**: `components/bottomSheet/BottomSheet.vue`

**구현 내용**:

- 하단에서 올라오는 시트 UI
- 드래그 앤 드롭으로 높이 조절
- 닫힌 상태 / 열린 상태 전환
- 내부 컨텐츠 슬롯 (MenuTabs, Navigate 등)

**주요 기능**:

- `handleDragStart()`: 터치 시작
- `handleDragMove()`: 드래그 중 높이 조절
- `handleDragEnd()`: 드래그 종료 시 스냅

**컴포저블**:

- `useBottomSheet.ts`: 드래그 로직 분리

**TODO**: 드래그 기능 실제 테스트 필요

---

### 8. Navigate (경로 안내) 컴포넌트

**상태**: 완료 (스크롤 높이 조정 필요)
**파일**: `components/bottomSheet/Navigate.vue`

**구현 내용**:

- 출발지/도착지 정보 표시
- 경로 정보 (거리, 시간) 표시
- 경유지(via points) 목록
- "길 안내 시작" 버튼

**사용 데이터**:

- `daBeeoMapStore.routeInfo`: 경로 정보
- `daBeeoMapStore.origin`: 출발지
- `daBeeoMapStore.destination`: 도착지

**TODO**: 스크롤 영역 높이 조정 필요

---

### 10. 모드 전환 (Default / Direction / Search) ⭐

**상태**: 완료
**파일**: `views/MapView.vue`

**구현 내용**:

- **Default 모드**: 기본 지도 탐색
- **Direction 모드**: 경로 찾기 활성화
- **Search 모드**: POI 검색

**모드별 동작**:

- Default: POI 클릭 시 InfoWindow 표시
- Direction: GPS로 출발지 자동 설정 → 목적지 선택 → 경로 표시
- Search: SearchPOI 페이지로 이동

---

## 구현된 컴포넌트 목록

### Views (페이지)

- ✅ `MapView.vue`: 메인 지도 화면
- ✅ `SearchPOI.vue`: POI 검색 화면
- ✅ `CongestionView.vue`: 혼잡도 화면
- ✅ `KioskView.vue`: 키오스크 메인
- ✅ `HomeView.vue`: 홈 화면

### BottomSheet 관련

- ✅ `BottomSheet.vue`: 하단 시트 컨테이너
- ✅ `MenuTabs.vue`: 탭 메뉴 (동편/서편)
- ✅ `Navigate.vue`: 경로 안내
- ✅ `PointCard.vue`: 출발지/도착지 카드
- ✅ `RouteCard.vue`: 경로 정보 카드
- ✅ `CongestionTable.vue`: 혼잡도 테이블
- ✅ `EastWest.vue`: 동편/서편 혼잡도

### SearchPOI 관련

- ✅ `POIList.vue`: POI 목록
- ✅ `POICard.vue`: POI 카드

### Common

- ✅ `InfoWindow.vue`: 정보창
- ✅ `searchInput.vue`: 검색 입력
- ✅ `CongestionQRCard.vue`: QR 카드

### Modals

- ✅ `TrainCenterModal.vue`: 교통센터 모달
- ✅ `AdModal.vue`: 광고 모달

---

## 🔧 구현된 Composables

- ✅ `useDabeeoMap.ts`: 지도 초기화/제어
- ✅ `useCongestionAPI.ts`: 혼잡도 API
- ✅ `useBottomSheet.ts`: 하단 시트 드래그

---

## 📦 구현된 Stores

- ✅ `daBeeoMap.ts`: 지도 핵심 로직 (가장 중요!)
- ✅ `language.ts`: 다국어 설정
- ✅ `map.ts`: 지도 UI 상태
- ✅ `congestion.ts`: 혼잡도 데이터
- ✅ `ui.ts`: 전역 UI 상태
- ✅ `bottomSheet.ts`: 하단 시트 상태

---

## 🎨 스타일 및 디자인

### CSS 변수

**파일**: `assets/color.css`

**정의된 색상**:

```css
--primary: #0066FF
--secondary: #00C896
--error: #FF3B30
--warning: #FF9500
--success: #34C759
--background: #F5F5F5
--text-primary: #000000
--text-secondary: #8E8E93
```

### 반응형 디자인

- 모바일 최적화 (터치 이벤트)
- 드래그 앤 드롭 UI
- 키오스크 화면 크기 대응

---

## 🎯 핵심 성과

### 1. 성능 최적화

- 재렌더링 최적화 완료
- 불필요한 리렌더링 방지

### 2. GPS 정확도

- GPS → 맵 좌표 변환 성공
- 실시간 위치 추적 가능
- 정확도: 건물 corner 기반 계산

### 3. 코드 품질

- TypeScript 타입 정의
- Composable 패턴 활용
- Pinia로 상태 관리 체계화
- 컴포넌트 재사용성 높음

---

## 🔍 참고 문서

- `1_개발환경.md`: 개발 환경 설정
- `2_프로젝트_구조.md`: 프로젝트 구조 상세

---
