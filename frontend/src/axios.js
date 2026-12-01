import axios from 'axios'

const allowedDomains = [
  'https://jsonplaceholder.typicode.com'
]

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 5000
})

api.interceptors.request.use((config) => {
  const url = new URL(config.url, config.baseURL)

  if (!allowedDomains.includes(url.origin)) {
    return Promise.reject(new Error('Domain not allowed'))
  }

  return config
})

export default api