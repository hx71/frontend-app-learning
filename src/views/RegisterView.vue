<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'
import { setAuth } from '../stores/auth'

const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function handleSubmit() {
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.post('/auth/register', {
      name: name.value,
      email: email.value,
      password: password.value
    })
    setAuth(data.token, data.user)
    router.push('/')
  } catch (err) {
    error.value = err.response?.data?.error || 'Registrasi gagal.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="card auth-card">
    <h1 style="margin-top: 0">Register</h1>

    <div v-if="error" class="alert-error">{{ error }}</div>

    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="name">Nama</label>
        <input id="name" v-model="name" type="text" required minlength="2" placeholder="Nama lengkap" />
      </div>

      <div class="form-group">
        <label for="email">Email</label>
        <input id="email" v-model="email" type="email" required placeholder="nama@email.com" />
      </div>

      <div class="form-group">
        <label for="password">Password</label>
        <input id="password" v-model="password" type="password" required minlength="6" placeholder="Minimal 6 karakter" />
      </div>

      <button type="submit" class="btn btn-primary" style="width: 100%" :disabled="loading">
        {{ loading ? 'Memproses...' : 'Daftar' }}
      </button>
    </form>

    <p class="muted" style="margin-top: 1rem; font-size: 0.9rem">
      Sudah punya akun? <router-link to="/login" style="color: var(--primary)">Login di sini</router-link>
    </p>
  </section>
</template>
