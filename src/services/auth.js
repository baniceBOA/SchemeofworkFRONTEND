
import { api } from './api.js'

export async function register({ email, password, name }) {
  const { data } = await api.post('/auth/register', { email, password, name })
  localStorage.setItem('auth_token', data.token)
  localStorage.setItem('auth_user', JSON.stringify(data.user))
  return data.user
}

export async function login({ email, password }) {
  const { data } = await api.post('/auth/login', { email, password })
  localStorage.setItem('auth_token', data.token)
  localStorage.setItem('auth_user', JSON.stringify(data.user))
  return data.user
}

export function logout() {
  localStorage.removeItem('auth_token')
  localStorage.removeItem('auth_user')
}

export function currentUser() {
  const s = localStorage.getItem('auth_user')
  return s ? JSON.parse(s) : null
}
