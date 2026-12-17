import { useId } from 'react';
import { Container } from '@/components/ui';
import { RevealOnScroll } from '@/motion';

const ELIZABETH_PORTRAIT_URL =
  'https://framerusercontent.com/images/qbK2f1NyWDhV0Aebb0yLc3QWc.png?width=2944&height=3924';

/**
 * Capsule-arched portrait SVG extracted from _reference/structure.json Section 3.
 */
function ElizabethPortraitSvg({ className = '' }: { className?: string }) {
  const patternId = useId();

  return (
    <svg
      viewBox="0 0 230 230"
      preserveAspectRatio="none"
      className={className}
      role="img"
      aria-label="Elizabeth portrait"
    >
      <defs>
        <pattern
          id={patternId}
          width="100%"
          height="100%"
          patternContentUnits="objectBoundingBox"
        >
          <image
            width="1"
            height="1"
            href={ELIZABETH_PORTRAIT_URL}
            preserveAspectRatio="none"
            transform="translate(0, -0.0808899456521739) scale(1, 1.3328804347826086)"
          />
        </pattern>
      </defs>
      <path
        d="M 230 57.5 C 230 25.744 178.513 0 115 0 C 51.487 0 0 25.744 0 57.5 L 0 172.5 C 0 204.256 51.487 230 115 230 C 178.513 230 230 204.256 230 172.5 Z"
        fill={`url(#${patternId})`}
      />
    </svg>
  );
}

/**
 * Section 03: Impact Testimonial section with white surface, ELIZABETH label,
 * capsule-arched portrait SVG, and editorial quote.
 */
export function ImpactTestimonialSection() {
  return (
    <section className="-mt-px bg-cream">
      <div className="rounded-arch-top bg-white py-20 lg:py-[120px]">
        <Container size="main" padding="wide">
          <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
            <RevealOnScroll direction="up">
              <p className="type-stat-label font-bold text-ink">ELIZABETH</p>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.08}>
              <ElizabethPortraitSvg className="h-[230px] w-[230px] shrink-0" />
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.14} className="w-full lg:max-w-580">
              <h2 className="type-h2 text-left indent-[110px] text-maroon lg:indent-[136px]">
                “This Program Gave Me The Confidence To Move Forward.”
              </h2>
            </RevealOnScroll>
          </div>
        </Container>
      </div>
    </section>
  );
}
