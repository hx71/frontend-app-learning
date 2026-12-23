import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { fetchCurrentUser } from './stores/auth'
import './assets/main.css'

fetchCurrentUser()

createApp(App).use(router).mount('#app')
