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
    <div class="auth-header">
      <span class="brand-mark" style="width: 40px; height: 40px; font-size: 1.05rem">M</span>
      <h1>Selamat datang kembali</h1>
      <p>Masuk ke akunmu untuk mulai menulis artikel.</p>
    </div>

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

      <button type="submit" class="btn btn-primary" style="width: 100%; padding: 0.7rem" :disabled="loading">
        {{ loading ? 'Memproses...' : 'Masuk' }}
      </button>
    </form>

    <p class="muted" style="margin: 1.25rem 0 0; text-align: center; font-size: 0.88rem">
      Belum punya akun?
      <router-link to="/register" style="color: var(--primary); font-weight: 600">Daftar sekarang</router-link>
    </p>
  </section>
</template>
