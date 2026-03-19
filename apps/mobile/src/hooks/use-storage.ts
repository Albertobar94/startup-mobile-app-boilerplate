import { useCallback, useState } from "react";
import { mmkvStorage } from "@/lib/mmkv";

export function useStorage<T>(key: string, defaultValue: T): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    const item = mmkvStorage.getString(key);
    if (item) {
      try {
        return JSON.parse(item) as T;
      } catch {
        return defaultValue;
      }
    }
    return defaultValue;
  });

  const setValue = useCallback(
    (value: T) => {
      setStoredValue(value);
      mmkvStorage.set(key, JSON.stringify(value));
    },
    [key],
  );

  return [storedValue, setValue];
}
