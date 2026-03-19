// Platform detection utilities for web environments
// For React Native platform detection, use Platform from "react-native" directly

declare const document: unknown;
declare const navigator: { product?: string; userAgent?: string } | undefined;

export const isWeb =
  typeof document !== "undefined" ||
  (typeof navigator !== "undefined" && navigator?.product !== "ReactNative");

export const isNative = !isWeb;

// These are best-effort detections; in React Native, use Platform.OS directly
export const isIOS =
  !isWeb && typeof navigator !== "undefined" && /iPhone|iPad|iPod/.test(navigator?.userAgent ?? "");
export const isAndroid =
  !isWeb && typeof navigator !== "undefined" && /Android/.test(navigator?.userAgent ?? "");
