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

onMounted(loadPost)
</script>

<template>
  <section>
    <p><router-link to="/" class="muted">← Kembali ke Beranda</router-link></p>

    <div v-if="error" class="alert-error">{{ error }}</div>
    <p v-else-if="loading" class="muted">Memuat detail artikel...</p>

    <article v-else-if="post" class="card">
      <h1 style="margin-top: 0">{{ post.title }}</h1>
      <div class="post-meta">
        Oleh <strong>{{ post.author?.name || 'Anonim' }}</strong> · {{ formatDate(post.created_at) }}
      </div>
      <p class="post-excerpt">{{ post.content }}</p>

      <div v-if="isOwner" class="actions">
        <router-link :to="`/posts/${post.id}/edit`" class="btn btn-outline">Edit</router-link>
        <button type="button" class="btn btn-danger" :disabled="deleting" @click="handleDelete">
          {{ deleting ? 'Menghapus...' : 'Hapus' }}
        </button>
      </div>
    </article>
  </section>
</template>
