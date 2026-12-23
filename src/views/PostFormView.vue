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
  <section class="card">
    <h1 style="margin-top: 0">{{ isEdit ? 'Edit Artikel' : 'Tulis Artikel Baru' }}</h1>

    <div v-if="error" class="alert-error">{{ error }}</div>
    <p v-if="loading" class="muted">Memuat artikel...</p>

    <form v-else @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="title">Judul</label>
        <input
          id="title"
          v-model="title"
          type="text"
          required
          minlength="3"
          maxlength="200"
          placeholder="Judul artikel..."
        />
      </div>

      <div class="form-group">
        <label for="content">Isi Artikel</label>
        <textarea
          id="content"
          v-model="content"
          rows="8"
          required
          minlength="5"
          placeholder="Tulis isi artikel di sini..."
        ></textarea>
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
  </section>
</template>
