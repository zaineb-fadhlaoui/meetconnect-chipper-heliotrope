import axios from 'axios';
import { toast } from 'react-hot-toast';

export const apiClient = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  timeout: 10000
});

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    
    if (!error.response) {
      const message = 'Network error. Please check your connection and ensure the backend server is running.';
      toast.error(message);
      return Promise.reject(new Error(message));
    }

    const errorMessage = error.response.data?.message || 'An unexpected error occurred';
    toast.error(errorMessage);
    return Promise.reject(new Error(errorMessage));
  }
);