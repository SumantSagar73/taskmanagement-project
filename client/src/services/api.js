import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000'
})

export function setAuthToken(token) {
  if (token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`
  else delete api.defaults.headers.common['Authorization']
}

// Initialize auth header from localStorage to avoid race conditions
try {
  const t = localStorage.getItem('token')
  if (t) api.defaults.headers.common['Authorization'] = `Bearer ${t}`
} catch (e) {
  // ignore (e.g., server-side rendering or missing localStorage)
}

// Debug: log requests and responses (remove or gate behind env in production)
api.interceptors.request.use(cfg => {
  // eslint-disable-next-line no-console
  console.log('API Request:', cfg.method.toUpperCase(), cfg.url, 'Auth:', cfg.headers?.Authorization)
  return cfg
})
api.interceptors.response.use(r => r, err => {
  // eslint-disable-next-line no-console
  console.error('API Response Error:', err.response?.status, err.response?.data)
  return Promise.reject(err)
})

export default api
