<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

const posts = ref([])
const search = ref('')
const loading = ref(false)
const error = ref('')

async function loadPosts() {
  loading.value = true
  error.value = ''
  try {
    const params = search.value.trim() ? { q: search.value.trim() } : {}
    const { data } = await api.get('/posts', { params })
    posts.value = data.data || []
  } catch (err) {
    error.value = err.response?.data?.error || 'Gagal memuat daftar artikel.'
  } finally {
    loading.value = false
  }
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

function truncate(text, max = 180) {
  if (!text || text.length <= max) return text
  return text.slice(0, max) + '...'
}

onMounted(loadPosts)
</script>

<template>
  <section>
    <h1>Artikel Terbaru</h1>

    <form class="search-bar" @submit.prevent="loadPosts">
      <input
        v-model="search"
        type="text"
        placeholder="Cari judul atau isi artikel..."
      />
      <button type="submit" class="btn btn-primary">Cari</button>
      <button
        v-if="search"
        type="button"
        class="btn btn-outline"
        @click="search = ''; loadPosts()"
      >
        Reset
      </button>
    </form>

    <div v-if="error" class="alert-error">{{ error }}</div>
    <p v-else-if="loading" class="muted">Memuat artikel...</p>
    <p v-else-if="posts.length === 0" class="muted">Belum ada artikel yang dipublikasikan.</p>

    <article v-for="post in posts" :key="post.id" class="card">
      <h2 class="post-title">
        <router-link :to="`/posts/${post.id}`">{{ post.title }}</router-link>
      </h2>
      <div class="post-meta">
        Oleh <strong>{{ post.author?.name || 'Anonim' }}</strong> · {{ formatDate(post.created_at) }}
      </div>
      <p class="post-excerpt">{{ truncate(post.content) }}</p>
    </article>
  </section>
</template>
