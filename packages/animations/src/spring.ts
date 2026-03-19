export const SPRING = {
  gentle: {
    damping: 20,
    stiffness: 150,
    mass: 1,
  },
  bouncy: {
    damping: 12,
    stiffness: 200,
    mass: 0.8,
  },
  stiff: {
    damping: 30,
    stiffness: 300,
    mass: 1,
  },
} as const;

export type SpringKey = keyof typeof SPRING;
