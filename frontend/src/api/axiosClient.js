import axios from 'axios'

const axiosClient = axios.create({
  baseURL: 'http://localhost:8000/api',
//   baseURL: `http://localhost:${process.env.REACT_APP_PORT || 4000}/api`,
  headers: { 'Content-Type': 'application/json' }
})

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default axiosClient
