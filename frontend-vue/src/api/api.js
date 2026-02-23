import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080'
})

api.interceptors.response.use(
  response => response,
  error => {
    const message = 
      error?.response?.data?.message || 
      'Erro inesperado'
    
    return Promise.reject(error)
  }
)
