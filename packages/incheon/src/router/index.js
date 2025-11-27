import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import KioskView from '@/views/KioskView.vue'
import TestShared from '@/views/TestView/TestShared.vue'
import CongestionView from '@/views/CongestionView.vue'
import DabeeomapsTestPage from '@/views/TestView/DabeeomapsTestPage.vue'
import SearchPOI from '@/views/SearchPOI.vue'
// import NaverMapTest from '@/views/TestView/NaverMapTest.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: '키오스크 선택',
        bodyClass: 'kiosk-list',
        removeBodyPadding: false,
        isKiosk: false,
      },
    },
    {
      path: '/test-shared',
      name: 'test-shared',
      component: TestShared,
      meta: {
        title: '디자인 시스템 테스트',
        bodyClass: 'test-page',
        removeBodyPadding: false,
        isKiosk: false,
      },
    },
    {
      path: '/dabeeomaps-test',
      name: 'dabeeomaps-test',
      component: DabeeomapsTestPage,
      meta: {
        title: '다비오맵스 테스트',
        bodyClass: 'dabeeomaps-test-page',
        removeBodyPadding: false,
        isKiosk: false,
      },
    },
    // {
    //   path: '/navermaps-test',
    //   name: 'navermaps-test',
    //   component: NaverMapTest,
    //   meta: {
    //     title: 'navermap테스트',
    //     bodyClass: 'navermaps-test-page',
    //     removeBodyPadding: false,
    //     isKiosk: false,
    //   },
    // },
    {
      path: '/:kioskNum(\\d+)',
      name: 'kiosk',
      component: KioskView,
      meta: {
        title: '인천공항 키오스크',
        bodyClass: 'kiosk-view',
        removeBodyPadding: true,
        isKiosk: true,
      },
    },
    {
      path: '/congestion/:kioskNum(\\d+)?',
      name: 'congestion',
      component: CongestionView,
      meta: {
        title: '인천공항 혼잡도',
        bodyClass: 'congestion-view',
        removeBodyPadding: true,
        isKiosk: true,
        fullscreen: true,
      },
    },
    {
      path: '/congestion/poiSearch',
      name: 'SearchPoi',
      component: SearchPOI,
      meta: {
        title: '인천공항 Poi검색',
        bodyClass: 'search',
        removeBodyPadding: true,
        isKiosk: true,
        fullscreen: true,
      },
    },
  ],
})

// 스타일 가드 (일단 간단하게 index.js에 포함)
router.beforeEach((to, from, next) => {
  // body 클래스 처리
  if (from.meta?.bodyClass) {
    document.body.classList.remove(from.meta.bodyClass)
  }
  if (to.meta?.bodyClass) {
    document.body.classList.add(to.meta.bodyClass)
  }

  // 키오스크 화면일 때
  if (to.meta?.removeBodyPadding) {
    document.body.style.margin = '0'
    document.body.style.padding = '0'

    // 스크롤은 기본적으로 허용 (필요시만 차단)
    // document.body.style.overflow = 'hidden'  // 제거!

    // 대신 스크롤바만 숨기기 (터치 스크롤은 가능)
    document.body.style.scrollbarWidth = 'none' // Firefox
    document.body.style.msOverflowStyle = 'none' // IE/Edge

    // Webkit 브라우저용 (Chrome, Safari)
    if (!document.getElementById('hide-scrollbar')) {
      const style = document.createElement('style')
      style.id = 'hide-scrollbar'
      style.innerHTML = `
        body.kiosk-view::-webkit-scrollbar {
          display: none;
        }
      `
      document.head.appendChild(style)
    }
  } else {
    document.body.style.margin = ''
    document.body.style.padding = ''
    document.body.style.scrollbarWidth = ''
    document.body.style.msOverflowStyle = ''
  }

  // 전체화면 모드
  if (to.meta?.fullscreen) {
    document.body.style.overflow = 'hidden'
    document.body.style.scrollbarWidth = 'none'
    document.body.style.msOverflowStyle = 'none'

    if (!document.getElementById('hide-scrollbar')) {
      const style = document.createElement('style')
      style.id = 'hide-scrollbar'
      style.innerHTML = `
        body::-webkit-scrollbar { display: none; }
        .congestion-view::-webkit-scrollbar { display: none; }
      `
      document.head.appendChild(style)
    }
  } else {
    document.body.style.overflow = ''
  }

  next()
})

export default router
