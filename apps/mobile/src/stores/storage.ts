import type { StateStorage } from "zustand/middleware";
import { mmkvStorage } from "@/lib/mmkv";

export const zustandMMKVStorage: StateStorage = {
  getItem: (name: string) => {
    const value = mmkvStorage.getString(name);
    return value ?? null;
  },
  setItem: (name: string, value: string) => {
    mmkvStorage.set(name, value);
  },
  removeItem: (name: string) => {
    mmkvStorage.delete(name);
  },
};
