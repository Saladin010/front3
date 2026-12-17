import type { ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';
import {
  FRAMER_SPRING_REVEAL,
  MOTION_OFFSETS,
  STAGGER_DELAY,
  VIEWPORT_CONFIG,
} from './presets';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';

interface RevealOnScrollProps {
  children: ReactNode;
  direction?: RevealDirection;
  offset?: number;
  delay?: number;
  once?: boolean;
  className?: string;
}

function getDirectionalOffset(direction: RevealDirection, offset?: number) {
  const yVal = offset ?? MOTION_OFFSETS.revealY;
  const xVal = offset ?? MOTION_OFFSETS.revealX;
  switch (direction) {
    case 'up':
      return { x: 0, y: yVal };
    case 'down':
      return { x: 0, y: -yVal };
    case 'left':
      return { x: xVal, y: 0 };
    case 'right':
      return { x: -xVal, y: 0 };
    case 'none':
    default:
      return { x: 0, y: 0 };
  }
}

/**
 * Viewport-triggered entrance reveal matching Framer's Eyebrow, Headline, and Card reveals.
 */
export function RevealOnScroll({
  children,
  direction = 'up',
  offset,
  delay = 0,
  once = VIEWPORT_CONFIG.once,
  className,
}: RevealOnScrollProps) {
  const { x, y } = getDirectionalOffset(direction, offset);

  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: VIEWPORT_CONFIG.amount }}
      transition={{ ...FRAMER_SPRING_REVEAL, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
  once?: boolean;
  className?: string;
}

export function StaggerGroup({
  children,
  stagger = STAGGER_DELAY,
  delayChildren = 0,
  once = VIEWPORT_CONFIG.once,
  className,
}: StaggerGroupProps) {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: VIEWPORT_CONFIG.amount }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  direction?: RevealDirection;
  offset?: number;
  className?: string;
}

export function StaggerItem({
  children,
  direction = 'up',
  offset,
  className,
}: StaggerItemProps) {
  const { x, y } = getDirectionalOffset(direction, offset);

  const itemVariants: Variants = {
    hidden: { opacity: 0, x, y },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: FRAMER_SPRING_REVEAL,
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
