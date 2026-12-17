import { useId } from 'react';
import { Button, Container } from '@/components/ui';
import { RevealOnScroll, ScrollParallax } from '@/motion';

const CTA_GROUP_PHOTO_URL =
  'https://framerusercontent.com/images/fKPjHsub6DxwMdMofAO5ztkMf0.png?width=778&height=1113';

/**
 * Section 09: Call To Action (CTA)
 * Maroon background, staggered editorial H2, indented H5 + primary button, and repeating D-arch photo mask.
 */
export function CtaSection() {
  const rawId = useId();
  const patternId = `cta-d-arch-pattern-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <section
      id="cta"
      className="overflow-hidden bg-maroon px-4 py-[72px] sm:px-8 lg:py-[96px]"
    >
      <Container
        size="main"
        padding="none"
        className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:gap-[100px]"
      >
        {/* Left Content Column */}
        <div className="flex w-full flex-col gap-8 lg:max-w-cta">
          <RevealOnScroll direction="up">
            <h2 className="type-cta-h2 max-w-[660px] text-brand-peach-text [text-indent:5.5rem] lg:[text-indent:9rem]">
              Help Us Create More Opportunities For Women.
            </h2>
          </RevealOnScroll>

          <RevealOnScroll
            direction="up"
            delay={0.08}
            className="flex flex-col items-start gap-8 pl-12 lg:pl-[176px]"
          >
            <h5 className="type-h5 max-w-325 text-white">
              Your support helps more women access training, mentorship, and career opportunities.
            </h5>
            <Button variant="primary" href="#contact">
              Start Your Journey
            </Button>
          </RevealOnScroll>
        </div>

        {/* Right Repeating D-Arch Shaped Group Photo Mask */}
        <ScrollParallax
          yRange={[28, -28]}
          rotateRange={[-6, 6]}
          className="shrink-0"
        >
          <div className="h-[332px] w-[332px] lg:h-[358px] lg:w-[358px]">
            <svg
              viewBox="0 0 358 358"
              preserveAspectRatio="none"
              className="h-full w-full"
              role="img"
              aria-label="Group of smiling women empowered by Feminist"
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
                    href={CTA_GROUP_PHOTO_URL}
                    preserveAspectRatio="none"
                    transform="translate(0, -0.21529562982005135) scale(1, 1.4305912596401027)"
                  />
                </pattern>
              </defs>
              <path
                d="M 0 358 C 49.431 358 89.5 317.931 89.5 268.5 L 89.5 358 C 138.931 358 179 317.931 179 268.5 L 179 358 C 277.859 358 358 277.859 358 179 C 358 80.141 277.859 0 179 0 L 179 89.5 C 179 40.069 138.931 0 89.5 0 L 89.5 89.5 C 89.5 40.069 49.431 0 0 0 Z"
                fill={`url(#${patternId})`}
              />
            </svg>
          </div>
        </ScrollParallax>
      </Container>
    </section>
  );
}
