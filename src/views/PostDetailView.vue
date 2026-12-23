<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/api'
import { authState } from '../stores/auth'

const route = useRoute()
const router = useRouter()

const post = ref(null)
const loading = ref(false)
const deleting = ref(false)
const error = ref('')

const isOwner = computed(() => {
  return Boolean(authState.user && post.value && authState.user.id === post.value.user_id)
})

async function loadPost() {
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.get(`/posts/${route.params.id}`)
    post.value = data.data
  } catch (err) {
    error.value = err.response?.data?.error || 'Artikel tidak ditemukan.'
  } finally {
    loading.value = false
  }
}

async function handleDelete() {
  if (!confirm('Yakin ingin menghapus artikel ini?')) return
  deleting.value = true
  error.value = ''
  try {
    await api.delete(`/posts/${post.value.id}`)
    router.push('/')
  } catch (err) {
    error.value = err.response?.data?.error || 'Gagal menghapus artikel.'
  } finally {
    deleting.value = false
  }
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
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

onMounted(loadPost)
</script>

<template>
  <section class="article-wrap">
    <router-link to="/" class="back-link">← Kembali ke Beranda</router-link>

    <div v-if="error" class="alert-error">{{ error }}</div>

    <div v-else-if="loading" class="skeleton-card">
      <div class="skeleton-line title"></div>
      <div class="skeleton-line short"></div>
      <div class="skeleton-line" style="margin-top: 1.5rem"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line" style="width: 70%"></div>
    </div>

    <article v-else-if="post" class="card">
      <h1 class="article-title">{{ post.title }}</h1>

      <div class="post-meta" style="margin-bottom: 0">
        <span class="avatar avatar-lg">{{ getInitial(post.author?.name) }}</span>
        <div>
          <div><strong>{{ post.author?.name || 'Anonim' }}</strong></div>
          <div style="font-size: 0.82rem; color: var(--muted)">
            {{ formatDate(post.created_at) }} · {{ readingTime(post.content) }}
          </div>
        </div>
      </div>

      <div class="article-body">{{ post.content }}</div>

      <div v-if="isOwner" class="actions">
        <router-link :to="`/posts/${post.id}/edit`" class="btn btn-outline">Edit Artikel</router-link>
        <button type="button" class="btn btn-danger" :disabled="deleting" @click="handleDelete">
          {{ deleting ? 'Menghapus...' : 'Hapus' }}
        </button>
      </div>
    </article>
  </section>
</template>
