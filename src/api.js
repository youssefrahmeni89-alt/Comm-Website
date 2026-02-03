import axios from 'axios'

const API = axios.create({ baseURL: process.env.VITE_API_URL || 'http://localhost:4000' })

export function setAuthToken(token) {
  if (token) API.defaults.headers.common['Authorization'] = `Bearer ${token}`
  else delete API.defaults.headers.common['Authorization']
}

export const register = (data) => API.post('/api/register', data)
export const login = (data) => API.post('/api/login', data)
export const getProducts = (q) => API.get('/api/products', { params: q ? { q } : {} })
export const getProduct = (id) => API.get(`/api/products/${id}`)
export const getCart = () => API.get('/api/cart')
export const addToCart = (payload) => API.post('/api/cart', payload)
export const removeCartItem = (productId) => API.delete(`/api/cart/${productId}`)
export const createOrder = () => API.post('/api/orders')
export const getOrders = () => API.get('/api/orders')

export default API
