import { type SharedValue, withSpring, withTiming } from "react-native-reanimated";
import { SPRING } from "./spring";
import { TIMING } from "./timing";

export const VARIANTS = {
  fadeIn: {
    from: { opacity: 0 },
    to: { opacity: 1 },
    duration: TIMING.normal,
  },
  fadeInUp: {
    from: { opacity: 0, translateY: 20 },
    to: { opacity: 1, translateY: 0 },
    duration: TIMING.normal,
  },
  fadeInDown: {
    from: { opacity: 0, translateY: -20 },
    to: { opacity: 1, translateY: 0 },
    duration: TIMING.normal,
  },
  slideInRight: {
    from: { opacity: 0, translateX: 20 },
    to: { opacity: 1, translateX: 0 },
    duration: TIMING.normal,
  },
  slideInLeft: {
    from: { opacity: 0, translateX: -20 },
    to: { opacity: 1, translateX: 0 },
    duration: TIMING.normal,
  },
  scaleIn: {
    from: { opacity: 0, scale: 0.9 },
    to: { opacity: 1, scale: 1 },
    duration: TIMING.fast,
  },
} as const;

export type VariantKey = keyof typeof VARIANTS;

export function applyTimingAnimation(
  sv: SharedValue<number>,
  toValue: number,
  duration = TIMING.normal,
): void {
  sv.value = withTiming(toValue, { duration });
}

export function applySpringAnimation(
  sv: SharedValue<number>,
  toValue: number,
  preset: keyof typeof SPRING = "gentle",
): void {
  sv.value = withSpring(toValue, SPRING[preset]);
}
