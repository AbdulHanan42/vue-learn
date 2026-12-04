import { createRouter, createWebHistory } from 'vue-router'
import Homeview from '@/views/HomePage.vue'
import Aboutview from '@/views/AboutPage.vue'
import ConditionShow from '@/components/Conditionshow.vue'
const routes = [
  
  {
    path: '/',
    name: 'HeroSec',
    component: ConditionShow
  },
  {
    path: '/homepage',
    name: 'Homepage',
    component: Homeview
  },
  {
    path:'/about',
    name: 'Aboutview',
    component: Aboutview

  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router
