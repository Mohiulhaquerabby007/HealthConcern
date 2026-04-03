import { create } from 'zustand';
import { User } from 'firebase/auth';

interface AuthState {
  user: User | null;
  token: string | null;
  role: string | null;
  isAuthenticated: boolean;
  setUser: (user: User | null, token: string | null, role?: string | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  role: null,
  isAuthenticated: false,
  setUser: (user, token, role = 'user') => set({ user, token, role, isAuthenticated: !!user }),
  logout: () => set({ user: null, token: null, role: null, isAuthenticated: false }),
}));
