import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ScrollParallaxProps {
  children: ReactNode;
  yRange?: [number, number];
  xRange?: [number, number];
  rotateRange?: [number, number];
  offset?: ['start end' | 'start start', 'end start' | 'end end'];
  className?: string;
}

/**
 * Scroll-linked transform wrapper matching Framer's useScroll parallax & rotation
 * observed in _reference/motion.json (Image Shape, Content Column, Decorative Shape).
 */
export function ScrollParallax({
  children,
  yRange = [0, 0],
  xRange = [0, 0],
  rotateRange = [0, 0],
  offset = ['start end', 'end start'],
  className,
}: ScrollParallaxProps) {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset,
  });

  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const x = useTransform(scrollYProgress, [0, 1], xRange);
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);

  return (
    <div ref={targetRef} className={className}>
      <motion.div style={{ y, x, rotate }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
