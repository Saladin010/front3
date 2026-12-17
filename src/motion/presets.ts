import type { Transition } from 'framer-motion';

/**
 * Global easing, spring, stagger, and hover presets derived from _reference/motion.json.
 */
export const FRAMER_EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const FRAMER_SPRING_REVEAL: Transition = {
  type: 'spring',
  stiffness: 180,
  damping: 24,
  mass: 1,
};

export const FRAMER_SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 320,
  damping: 28,
  mass: 0.9,
};

export const FRAMER_TWEEN_EASE: Transition = {
  duration: 0.55,
  ease: FRAMER_EASE_OUT,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.18,
} as const;

export const STAGGER_DELAY = 0.08;

/**
 * Exact reveal offsets & hover deltas observed in _reference/motion.json
 */
export const MOTION_OFFSETS = {
  revealY: 30, // Eyebrow / Headline translateY(30px) -> 0
  revealX: 64, // Card / Stat pill horizontal slide-in
  parallaxYPositive: 150, // Image Shape atTop ~150.99px -> 0
  parallaxYNegative: -94, // Content Column atTop ~-94.37px -> 0
} as const;

export const HOVER_DELTAS = {
  cardMediaScale: 1.04, // Upcoming Events Variant 1 inner media scale(1.04)
  navMenuIconRotateDeg: -45, // Nav Logo & Menu Icon rotation on hover
  buttonShapeRestRotateDeg: -57, // Decorative Shape initial rotation
  buttonShapeHoverRotateDeg: 33, // Decorative Shape hover rotation delta
  linkColorTransitionMs: 250,
} as const;
