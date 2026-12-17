import type { CSSProperties, ReactNode } from 'react';

interface MarqueeLoopProps {
  children: ReactNode;
  durationSeconds?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  gap?: string;
  className?: string;
}

/**
 * Infinite horizontal marquee track matching Framer's Program Pills & Testimonials tickers.
 */
export function MarqueeLoop({
  children,
  durationSeconds = 28,
  reverse = false,
  pauseOnHover = true,
  gap = 'var(--gap-12)',
  className = '',
}: MarqueeLoopProps) {
  const trackStyle = {
    '--marquee-duration': `${durationSeconds}s`,
  } as CSSProperties;

  return (
    <div
      className={`w-full overflow-hidden ${pauseOnHover ? 'marquee-pause-on-hover' : ''} ${className}`}
      style={trackStyle}
    >
      <div className={reverse ? 'animate-marquee-reverse' : 'animate-marquee'}>
        <div className="flex shrink-0 items-center" style={{ gap, paddingRight: gap }}>
          {children}
        </div>
        <div
          className="flex shrink-0 items-center"
          style={{ gap, paddingRight: gap }}
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
