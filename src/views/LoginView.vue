<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/api'
import { setAuth } from '../stores/auth'

const route = useRoute()
const router = useRouter()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function handleSubmit() {
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.post('/auth/login', {
      email: email.value,
      password: password.value
    })
    setAuth(data.token, data.user)
    router.push(route.query.redirect || '/')
  } catch (err) {
    error.value = err.response?.data?.error || 'Login gagal. Periksa email dan password.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="card auth-card">
    <h1 style="margin-top: 0">Login</h1>

    <div v-if="error" class="alert-error">{{ error }}</div>

    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="email">Email</label>
        <input id="email" v-model="email" type="email" required placeholder="nama@email.com" />
      </div>

      <div class="form-group">
        <label for="password">Password</label>
        <input id="password" v-model="password" type="password" required placeholder="••••••••" />
      </div>

      <button type="submit" class="btn btn-primary" style="width: 100%" :disabled="loading">
        {{ loading ? 'Memproses...' : 'Login' }}
      </button>
    </form>

    <p class="muted" style="margin-top: 1rem; font-size: 0.9rem">
      Belum punya akun? <router-link to="/register" style="color: var(--primary)">Register di sini</router-link>
    </p>
  </section>
</template>
