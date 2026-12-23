<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'
import { authState } from '../stores/auth'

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
    month: 'short',
    year: 'numeric'
  })
}

function readingTime(text) {
  if (!text) return '1 mnt baca'
  const words = text.trim().split(/\s+/).length
  const mins = Math.max(1, Math.ceil(words / 200))
  return `${mins} mnt baca`
}

function getInitial(name) {
  return (name || 'A').trim().charAt(0).toUpperCase()
}

function truncate(text, max = 180) {
  if (!text || text.length <= max) return text
  return text.slice(0, max) + '...'
}

onMounted(loadPosts)
</script>

<template>
  <section>
    <div class="hero">
      <span class="hero-badge">Artikel &amp; Catatan</span>
      <h1>Ide, cerita, dan catatan singkat.</h1>
      <p>Temukan tulisan terbaru atau bagikan pemikiranmu sendiri.</p>
    </div>

    <form class="search-bar" @submit.prevent="loadPosts">
      <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        v-model="search"
        type="text"
        placeholder="Cari judul atau isi artikel..."
      />
      <button
        v-if="search"
        type="button"
        class="btn btn-ghost"
        @click="search = ''; loadPosts()"
      >
        Reset
      </button>
      <button type="submit" class="btn btn-primary">Cari</button>
    </form>

    <div v-if="error" class="alert-error">{{ error }}</div>

    <div v-else-if="loading" class="post-list">
      <div v-for="n in 3" :key="n" class="skeleton-card">
        <div class="skeleton-line short"></div>
        <div class="skeleton-line title"></div>
        <div class="skeleton-line"></div>
        <div class="skeleton-line" style="width: 80%; margin-bottom: 0"></div>
      </div>
    </div>

    <div v-else-if="posts.length === 0" class="empty-state">
      <h3>Belum ada artikel</h3>
      <p>{{ search ? 'Tidak ada artikel yang cocok dengan pencarianmu.' : 'Jadilah yang pertama membagikan tulisan di sini.' }}</p>
      <router-link :to="authState.token ? '/posts/new' : '/register'" class="btn btn-primary">
        {{ authState.token ? '+ Tulis Artikel Pertama' : 'Daftar & Mulai Menulis' }}
      </router-link>
    </div>

    <div v-else class="post-list">
      <article v-for="post in posts" :key="post.id" class="card post-card">
        <div class="post-meta">
          <span class="avatar">{{ getInitial(post.author?.name) }}</span>
          <strong>{{ post.author?.name || 'Anonim' }}</strong>
          <span class="meta-dot">•</span>
          <span>{{ formatDate(post.created_at) }}</span>
          <span class="meta-dot">•</span>
          <span>{{ readingTime(post.content) }}</span>
        </div>

        <h2 class="post-title">
          <router-link :to="`/posts/${post.id}`">{{ post.title }}</router-link>
        </h2>

        <p class="post-excerpt">{{ truncate(post.content) }}</p>

        <router-link :to="`/posts/${post.id}`" class="read-more">
          Baca selengkapnya →
        </router-link>
      </article>
    </div>
  </section>
</template>
