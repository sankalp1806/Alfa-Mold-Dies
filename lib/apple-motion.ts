/**
 * Apple WWDC "Designing Fluid Interfaces" motion primitives for the web.
 *
 * - Default UI transitions are critically damped (bounce: 0) so they settle cleanly without distraction.
 * - Momentum/flick transitions allow subtle overshoot (bounce: 0.2) only when preceded by velocity.
 * - Momentum projection uses Apple's exponential-decay formula rather than v^2 / (2a).
 */

export const SPRING_DEFAULT = {
  type: 'spring' as const,
  bounce: 0,
  duration: 0.4,
};

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  bounce: 0,
  duration: 0.3,
};

export const SPRING_MOMENTUM = {
  type: 'spring' as const,
  bounce: 0.2,
  duration: 0.4,
};

/**
 * Projects the resting position from release velocity (px/s), matching UIScrollView deceleration.
 * decelerationRate ~ 0.998 for natural glide, 0.99 for snappier snap.
 */
export function projectVelocity(initialVelocity: number, decelerationRate = 0.998): number {
  return ((initialVelocity / 1000) * decelerationRate) / (1 - decelerationRate);
}

/**
 * Progressive rubber-band resistance past a boundary so edges feel soft and physical, never frozen.
 */
export function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}
