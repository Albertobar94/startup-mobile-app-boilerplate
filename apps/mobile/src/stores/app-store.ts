import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { zustandMMKVStorage } from "./storage";

type Theme = "light" | "dark" | "system";

interface AppStoreState {
  theme: Theme;
  isOnboardingCompleted: boolean;
  setTheme: (theme: Theme) => void;
  setOnboardingCompleted: (completed: boolean) => void;
}

export const useAppStore = create<AppStoreState>()(
  persist(
    (set) => ({
      theme: "system",
      isOnboardingCompleted: false,
      setTheme: (theme) => set({ theme }),
      setOnboardingCompleted: (isOnboardingCompleted) => set({ isOnboardingCompleted }),
    }),
    {
      name: "app-store",
      storage: createJSONStorage(() => zustandMMKVStorage),
    },
  ),
);
