export const TIMING = {
  fast: 150,
  normal: 250,
  slow: 400,
} as const;

export type TimingKey = keyof typeof TIMING;
