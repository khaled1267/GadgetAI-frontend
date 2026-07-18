import axios from 'axios';

// Base API instance linked to standard backend routing
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1',
  withCredentials: true, // Send HTTP-Only Cookies (JWT) automatically
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically inject JWT header if saved in localStorage (fallback if cookie fails/not used)
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Handle global responses or standard validation rejects
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If auth failure token expired, clear client session state
    if (error.response && error.response.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
      }
    }
    return Promise.reject(error);
  }
);
