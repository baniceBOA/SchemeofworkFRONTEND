
import { api } from './api.js'

export async function saveScheme(scheme) {
  try {
    await api.get(`/schemes/${scheme.id}`)
    const { data } = await api.put(`/schemes/${scheme.id}`, {
      subject: scheme.subject,
      termStart: scheme.termStart,
      termEnd: scheme.termEnd,
      topics: scheme.topics,
      schedule: scheme.schedule,
      settings: scheme.settings
    })
    return data
  } catch {
    const { data } = await api.post('/schemes', {
      id: scheme.id,
      subject: scheme.subject,
      termStart: scheme.termStart,
      termEnd: scheme.termEnd,
      topics: scheme.topics,
      schedule: scheme.schedule,
      settings: scheme.settings
    })
    return data
  }
}

export async function listSchemes() {
  const { data } = await api.get('/schemes')
  return data.schemes
}

export async function getScheme(id) {
  const { data } = await api.get(`/schemes/${id}`)
  return data
}

export async function deleteScheme(id) {
  await api.delete(`/schemes/${id}`)
}
