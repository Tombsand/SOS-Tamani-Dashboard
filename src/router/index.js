import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '@/view/DashboardView.vue'
import AddMenuView from '@/view/AddMenuView.vue'
import EditMenuView from '@/view/EditMenuView.vue'
import DetailMenuView from '@/view/DetailMenuView.vue'
import LandingView from '@/view/LandingView.vue'

const routes = [
  {path: '/', name: 'landing-page', component: LandingView},
  {path: '/dashboard', name: 'dashboard', component: DashboardView},
  {path: '/add-menu', name: 'add-menu', component: AddMenuView},
  {path: '/edit-menu', name: 'edit-menu', component: EditMenuView},
  {path: '/view-menu', name: 'view-menu', component: DetailMenuView},
  {path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router