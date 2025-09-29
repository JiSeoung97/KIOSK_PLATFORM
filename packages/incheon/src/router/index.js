import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TestShared from '@/views/TestShared.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/test-shared',
      name: 'test-shared',
      component: TestShared,
    },
    {
      path: '/:kioskNum',
      name: 'kioskNum',
      component: HomeView,
    },
  ],
})

export default router
