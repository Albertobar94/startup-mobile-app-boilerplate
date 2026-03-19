import { ReduceMotion } from "react-native-reanimated";

export { ReduceMotion };

export function getReducedMotionConfig(prefersReduced: boolean) {
  return {
    reduceMotion: prefersReduced ? ReduceMotion.Always : ReduceMotion.Never,
  };
}
