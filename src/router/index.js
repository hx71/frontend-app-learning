import { createRouter, createWebHistory } from 'vue-router'
import { isAuthenticated } from '../stores/auth'

import HomeView from '../views/HomeView.vue'
import PostDetailView from '../views/PostDetailView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import PostFormView from '../views/PostFormView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/posts/new', name: 'post-create', component: PostFormView, meta: { requiresAuth: true } },
  { path: '/posts/:id', name: 'post-detail', component: PostDetailView },
  { path: '/posts/:id/edit', name: 'post-edit', component: PostFormView, meta: { requiresAuth: true } },
  { path: '/login', name: 'login', component: LoginView, meta: { guestOnly: true } },
  { path: '/register', name: 'register', component: RegisterView, meta: { guestOnly: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.guestOnly && isAuthenticated()) {
    return { name: 'home' }
  }
})

export default router
