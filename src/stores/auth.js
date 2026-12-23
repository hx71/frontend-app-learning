import { reactive } from 'vue'
import api from '../services/api'

const savedUser = localStorage.getItem('user')

export const authState = reactive({
  token: localStorage.getItem('token') || null,
  user: savedUser ? JSON.parse(savedUser) : null
})

export function isAuthenticated() {
  return Boolean(authState.token)
}

export function setAuth(token, user) {
  authState.token = token
  authState.user = user
  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user))
}

export function clearAuth() {
  authState.token = null
  authState.user = null
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

export async function fetchCurrentUser() {
  if (!authState.token) return
  try {
    const { data } = await api.get('/me')
    authState.user = data.user
    localStorage.setItem('user', JSON.stringify(data.user))
  } catch {
    clearAuth()
  }
}
