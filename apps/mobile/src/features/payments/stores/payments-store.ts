import { create } from "zustand";

interface PaymentsStoreState {
  hasSeenPaywall: boolean;
  setHasSeenPaywall: (value: boolean) => void;
}

export const usePaymentsStore = create<PaymentsStoreState>()((set) => ({
  hasSeenPaywall: false,
  setHasSeenPaywall: (hasSeenPaywall) => set({ hasSeenPaywall }),
}));
