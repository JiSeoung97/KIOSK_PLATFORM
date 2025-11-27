# TO-BE (개발 해야할 영역)

1. ui 및 성능 최적화
2. 테스트 후 수정 보완
3. 현재 POI검색 시 search에서는 엔터입력 혹은 돋보기 클릭으로 검색가능 =>1글자 입력시마다 검색 (하면 좋음)
4. 현재 위치 마커 생성 시점 조정 => 이건 gpsConvert 기능 만들어놨는데 아직 테스트 못해봄
5. 사용자가 경로 검색 후 사용자 위치에 따라 이미 지나간 routeCard 삭제 => 이건 dabeeo 측에서 기능을 만들어 놨음
6. 현재 혼잡도 api를 테스트 해보지 못해서 나중에 성능 개선 이후 TEST 브랜치에서 확인 필요함.
7. POI검색 관련 기능들은 아직 번역기능을 추가하지 못해서 저부분은 한글로 나올 것인데 dabeeoMap에 일본어, 중국어 추가 후 작업 필요 -> 홍진휘씨 측에 부탁하면 될 것

## 개발 시 dabeeo관련 참고 링크

- 1. https://api-doc.dabeeomaps.com/index.html => dabeeoMaps api-docs
- 2. https://api-sample.dabeeomaps.com/getStarted => dabeooMap 홈페이지 api문서
- 3. https://www.npmjs.com/package/dabeeomaps => npm dabeeoMap 문서

## vue 문서

- https://ko.vuejs.org/guide/introduction.html

## PINIA

- https://pinia.vuejs.kr/core-concepts/

### 혹시 naverMap으로 롤백한다고 하면 확인

- https://navermaps.github.io/maps.js.ncp/docs/
