import { create } from 'zustand'

export const useAuth = create((set) => ({
  user: false,
  logIn: () => set({isLogin: true }),
  logOut: () => set({ isLogin: false }),  
}))