import { useEffect, useRef } from "react";
import type { AppStateStatus } from "react-native";
import { AppState } from "react-native";

export function useAppState(onChange: (state: AppStateStatus) => void): void {
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      onChangeRef.current(state);
    });
    return () => subscription.remove();
  }, []);
}
