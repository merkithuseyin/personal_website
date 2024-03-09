import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CalculatorPrivacyPolicyView from '../views/CalculatorPrivacyPolicyView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/apps/calculator/privacy-policy',
      name: 'calculator privacy-policy',
      component: CalculatorPrivacyPolicyView
    }
  ]
})

export default router
