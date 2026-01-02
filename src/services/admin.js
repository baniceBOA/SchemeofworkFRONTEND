
import { api } from '../services/api.js'

export async function adminListUsers() {
  const { data } = await api.get('/admin/users')
  return data.users
}

export async function adminCreateUser({ email, name, password, role }) {
  const { data } = await api.post('/admin/users', { email, name, password, role })
  return data.user
}

export async function adminUpdateUser(id, { email, name, password, role }) {
  const { data } = await api.put(`/admin/users/${id}`, { email, name, password, role })
  return data.user
}

export async function adminDeleteUser(id) {
  await api.delete(`/admin/users/${id}`)
}

export async function adminStats(days = 30) {
  const { data } = await api.get(`/admin/stats?days=${days}`)
  return data
}

export async function adminLogs(limit = 200) {
  const { data } = await api.get(`/admin/logs?limit=${limit}`)
  return data.logs
}
