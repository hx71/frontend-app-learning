<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/api'

const route = useRoute()
const router = useRouter()

const isEdit = computed(() => Boolean(route.params.id))

const title = ref('')
const content = ref('')
const loading = ref(false)
const submitting = ref(false)
const error = ref('')

const wordCount = computed(() => {
  const trimmed = content.value.trim()
  return trimmed ? trimmed.split(/\s+/).length : 0
})

async function loadPost() {
  if (!isEdit.value) return
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.get(`/posts/${route.params.id}`)
    title.value = data.data.title
    content.value = data.data.content
  } catch (err) {
    error.value = err.response?.data?.error || 'Gagal memuat data artikel.'
  } finally {
    loading.value = false
  }
}

async function handleSubmit() {
  submitting.value = true
  error.value = ''
  try {
    if (isEdit.value) {
      await api.put(`/posts/${route.params.id}`, {
        title: title.value,
        content: content.value
      })
      router.push(`/posts/${route.params.id}`)
    } else {
      const { data } = await api.post('/posts', {
        title: title.value,
        content: content.value
      })
      router.push(`/posts/${data.data.id}`)
    }
  } catch (err) {
    error.value = err.response?.data?.error || 'Gagal menyimpan artikel.'
  } finally {
    submitting.value = false
  }
}

onMounted(loadPost)
</script>

<template>
  <section class="article-wrap">
    <router-link :to="isEdit ? `/posts/${route.params.id}` : '/'" class="back-link">
      ← Kembali
    </router-link>

    <div class="card">
      <h1 style="margin: 0 0 0.35rem; font-size: 1.65rem; letter-spacing: -0.02em">
        {{ isEdit ? 'Edit Artikel' : 'Tulis Artikel Baru' }}
      </h1>
      <p class="muted" style="margin: 0 0 1.5rem; font-size: 0.92rem">
        {{ isEdit ? 'Perbarui judul atau isi tulisanmu.' : 'Bagikan ide dan catatanmu dengan pembaca.' }}
      </p>

      <div v-if="error" class="alert-error">{{ error }}</div>
      <p v-if="loading" class="muted">Memuat artikel...</p>

      <form v-else @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="title">Judul Artikel</label>
          <input
            id="title"
            v-model="title"
            type="text"
            required
            minlength="3"
            maxlength="200"
            placeholder="Contoh: Pengalaman Pertama Deploy Go & Vue ke VPS"
          />
          <div class="form-hint">
            <span>Minimal 3 karakter</span>
            <span>{{ title.length }}/200</span>
          </div>
        </div>

        <div class="form-group">
          <label for="content">Isi Artikel</label>
          <textarea
            id="content"
            v-model="content"
            rows="10"
            required
            minlength="5"
            placeholder="Mulai tulis ceritamu di sini..."
          ></textarea>
          <div class="form-hint">
            <span>Gunakan baris baru untuk memisahkan paragraf</span>
            <span>{{ wordCount }} kata</span>
          </div>
        </div>

        <div class="actions">
          <button type="submit" class="btn btn-primary" :disabled="submitting">
            {{ submitting ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Publikasikan' }}
          </button>
          <router-link :to="isEdit ? `/posts/${route.params.id}` : '/'" class="btn btn-outline">
            Batal
          </router-link>
        </div>
      </form>
    </div>
  </section>
</template>
