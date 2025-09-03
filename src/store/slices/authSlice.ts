import { StateCreator } from 'zustand';
import { AuthState } from '../../types';
import { auth } from '../../services/api';

export interface AuthSlice extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const createAuthSlice: StateCreator<AuthSlice> = (set) => ({
  user: null,
  isAuthenticated: false,
  login: async (email, password) => {
    try {
      const { user, token } = await auth.login(email, password);
      localStorage.setItem('token', token);
      set({ user, isAuthenticated: true });
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },
  register: async (name, email, password) => {
    try {
      const { user, token } = await auth.register(name, email, password);
      localStorage.setItem('token', token);
      set({ user, isAuthenticated: true });
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  },
  logout: async () => {
    try {
      await auth.logout();
      localStorage.removeItem('token');
      set({ user: null, isAuthenticated: false });
    } catch (error) {
      console.error('Logout failed:', error);
      throw error;
    }
  }
});