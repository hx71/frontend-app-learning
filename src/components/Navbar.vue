<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { authState, clearAuth } from '../stores/auth'

const router = useRouter()

const userInitial = computed(() => {
  const name = authState.user?.name || 'U'
  return name.trim().charAt(0).toUpperCase()
})

function handleLogout() {
  clearAuth()
  router.push('/')
}
</script>

<template>
  <header class="navbar">
    <div class="navbar-inner">
      <router-link to="/" class="brand">
        <span class="brand-mark">M</span>
        <span>Mini Blog</span>
      </router-link>

      <nav class="nav-links">
        <router-link to="/" class="nav-link nav-link-home">Beranda</router-link>

        <template v-if="authState.token">
          <router-link to="/posts/new" class="btn btn-primary">+ Tulis</router-link>
          <div class="user-pill" :title="authState.user?.name">
            <span class="avatar">{{ userInitial }}</span>
            <span class="user-name-text">{{ authState.user?.name }}</span>
          </div>
          <button type="button" class="btn btn-ghost" @click="handleLogout">Logout</button>
        </template>

        <template v-else>
          <router-link to="/login" class="nav-link">Login</router-link>
          <router-link to="/register" class="btn btn-primary">Mulai Menulis</router-link>
        </template>
      </nav>
    </div>
  </header>
</template>
