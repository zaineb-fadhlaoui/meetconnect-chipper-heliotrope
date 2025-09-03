import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { AuthSlice, createAuthSlice } from './slices/authSlice';

export const useStore = create<AuthSlice>()(
  devtools(
    (...args) => ({
      ...createAuthSlice(...args)
    }),
    { name: 'app-store' }
  )
);

export const useAuthStore = useStore;