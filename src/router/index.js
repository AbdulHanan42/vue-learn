import { createRouter, createWebHistory } from 'vue-router'
import Aboutview from '@/views/AboutPage.vue'
import ConditionShow from '@/components/Conditionshow.vue'
const routes = [
  
  {
    path: '/',
    name: 'HeroSec',
    component: ConditionShow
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
