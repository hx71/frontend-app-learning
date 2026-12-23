<script setup>
import Navbar from './components/Navbar.vue'
</script>

<template>
  <Navbar />
  <main class="container">
    <router-view />
  </main>
  <footer class="site-footer">
    Mini Blog · Dibuat dengan Go &amp; Vue 3
  </footer>
</template>
