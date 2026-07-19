export const EASING = {
  premium: [0.16, 1, 0.3, 1] as const,
  smooth: [0.4, 0, 0.2, 1] as const,
  bounce: [0.34, 1.56, 0.64, 1] as const,
  text: [0.25, 0.46, 0.45, 0.94] as const,
  spring: {
    type: 'spring' as const,
    stiffness: 100,
    damping: 20,
    mass: 0.5,
  },
}
