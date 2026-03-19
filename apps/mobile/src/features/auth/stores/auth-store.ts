import type { Session } from "@repo/types";
import { create } from "zustand";

interface AuthStoreState {
  session: Session | null;
  isLoading: boolean;
  setSession: (session: Session) => void;
  clearSession: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthStoreState>()((set) => ({
  session: null,
  isLoading: true,
  setSession: (session) => set({ session, isLoading: false }),
  clearSession: () => set({ session: null, isLoading: false }),
  setLoading: (isLoading) => set({ isLoading }),
}));
