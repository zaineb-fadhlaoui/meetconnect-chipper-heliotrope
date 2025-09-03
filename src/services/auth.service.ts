import { apiClient } from './api/config';
import type { User } from '../types';
import { toast } from 'react-hot-toast';

interface AuthResponse {
  user: User;
  token: string;
}

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      const { data } = await apiClient.post<AuthResponse>('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      return data;
    } catch (error) {
      throw new Error('Login failed. Please check your credentials.');
    }
  },

  async register(name: string, email: string, password: string): Promise<AuthResponse> {
    try {
      const { data } = await apiClient.post<AuthResponse>('/auth/register', {
        name,
        email,
        password,
        password_confirmation: password
      });
      localStorage.setItem('token', data.token);
      return data;
    } catch (error) {
      throw new Error('Registration failed. Please try again.');
    }
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
      localStorage.removeItem('token');
    } catch (error) {
      toast.error('Logout failed. Please try again.');
      throw error;
    }
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
};