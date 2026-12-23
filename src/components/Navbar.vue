<script setup>
import { useRouter } from 'vue-router'
import { authState, clearAuth } from '../stores/auth'

const router = useRouter()

function handleLogout() {
  clearAuth()
  router.push('/')
}
</script>

<template>
  <header class="navbar">
    <div class="navbar-inner">
      <router-link to="/" class="brand">Mini Blog</router-link>

      <nav class="nav-links">
        <router-link to="/">Beranda</router-link>

        <template v-if="authState.token">
          <router-link to="/posts/new" class="btn btn-primary">+ Tulis Artikel</router-link>
          <span class="user-name">{{ authState.user?.name }}</span>
          <button type="button" class="btn btn-outline" @click="handleLogout">Logout</button>
        </template>

        <template v-else>
          <router-link to="/login" class="btn btn-outline">Login</router-link>
          <router-link to="/register" class="btn btn-primary">Register</router-link>
        </template>
      </nav>
    </div>
  </header>
</template>
