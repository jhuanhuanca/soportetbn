import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../pages/HomePage.vue'
import TutorialesPage from '../pages/TutorialesPage.vue'
import BonosPage from '../pages/BonosPage.vue'
import ContactoPage from '../pages/ContactoPage.vue'

export const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/tutoriales', name: 'tutoriales', component: TutorialesPage },
  { path: '/bonos', name: 'bonos', component: BonosPage },
  { path: '/contacto', name: 'contacto', component: ContactoPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router

