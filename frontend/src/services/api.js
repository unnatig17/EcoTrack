import axios from 'axios';

// Base URL for our Node.js backend
const API_URL = 'http://localhost:5000/api';

// Create axios instance for backend
const api = axios.create({
  baseURL: API_URL,
});

// Add a request interceptor to include JWT token in headers
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('eco_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Create axios instance for the Python AI Service
// Since Python runs on 8000, we'd normally proxy it, but for browser calls
// we should avoid localhost.
export const aiApi = axios.create({
  baseURL: '/ai-api',
});

export default api;
