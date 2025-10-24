import axios from 'axios'

const BASE_URL = 'http://localhost:5000/api'

// Create axios instance for auth
export const authAPI = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Create axios instance for products
export const productAPI = axios.create({
  baseURL: `${BASE_URL}/products`,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
const addAuthToken = (config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}

const handleRequestError = (error) => {
  return Promise.reject(error)
}

// Response interceptor to handle common errors
const handleResponseError = (error) => {
  if (error.response?.status === 401) {
    // Token expired or invalid
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    window.location.href = '/login'
  }
  return Promise.reject(error)
}

// Add interceptors to both instances
[authAPI, productAPI].forEach(apiInstance => {
  apiInstance.interceptors.request.use(addAuthToken, handleRequestError)
  apiInstance.interceptors.response.use(
    response => response,
    handleResponseError
  )
})