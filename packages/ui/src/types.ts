import type { VariantProps as CVAVariantProps } from "class-variance-authority";

export type VariantProps<T extends (...args: never[]) => unknown> = CVAVariantProps<T>;
