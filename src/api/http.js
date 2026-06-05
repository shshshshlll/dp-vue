import { clearStoredSession, getStoredToken } from '../utils/session.js'

const API_PREFIX = '/api'

async function parseJsonSafely(response) {
  const text = await response.text()
  if (!text) {
    return null
  }

  return JSON.parse(text)
}

export async function apiRequest(path, { method = 'GET', query, body, headers } = {}) {
  const url = new URL(`${API_PREFIX}${path}`, window.location.origin)

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, value)
      }
    })
  }

  const token = getStoredToken()
  const response = await fetch(url.toString(), {
    method,
    headers: {
      Accept: 'application/json',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { authorization: token } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  const payload = await parseJsonSafely(response)

  if (!response.ok) {
    const message = payload?.errorMsg || `请求失败：${response.status}`
    throw new Error(message)
  }

  if (payload && payload.success === false) {
    if (response.status === 401 || payload.errorMsg?.includes('未登录')) {
      clearStoredSession()
    }

    throw new Error(payload.errorMsg || '请求失败')
  }

  return payload
}
