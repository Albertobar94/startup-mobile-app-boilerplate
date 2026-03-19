import { vi } from "vitest";

export const SafeAreaView = "SafeAreaView";
export const SafeAreaProvider = "SafeAreaProvider";
export const useSafeAreaInsets = vi.fn(() => ({ top: 0, right: 0, bottom: 0, left: 0 }));
export const useSafeAreaFrame = vi.fn(() => ({ x: 0, y: 0, width: 375, height: 812 }));
