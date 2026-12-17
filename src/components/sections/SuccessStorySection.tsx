import { useEffect, useId, useState } from 'react';
import { Container, EyebrowBadge } from '@/components/ui';
import { MarqueeLoop, RevealOnScroll, ScrollParallax } from '@/motion';

interface PartnerLogo {
  id: string;
  name: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

const PARTNER_LOGOS: PartnerLogo[] = [
  {
    id: 'un-women',
    name: 'UN Women',
    src: 'https://framerusercontent.com/images/MfufAtaCYsxuDEW2N8AU5CktwdA.png?scale-down-to=512&width=751&height=217',
    alt: 'UN Women logo',
    width: 120,
    height: 35,
  },
  {
    id: 'girls-who-code',
    name: 'Girls Who Code',
    src: 'https://framerusercontent.com/images/eEDqu4Gv8boyW0yZhmyXQbGpM.png?scale-down-to=512&width=1280&height=542',
    alt: 'Girls Who Code logo',
    width: 120,
    height: 51,
  },
  {
    id: 'women-in-tech',
    name: 'Women in Tech',
    src: 'https://framerusercontent.com/images/V0PERIFk0IA1s99sCTEEq46MYA.png?scale-down-to=512&width=700&height=343',
    alt: 'Women in Tech logo',
    width: 120,
    height: 59,
  },
  {
    id: 'womens-world-banking',
    name: "Women's World Banking",
    src: 'https://framerusercontent.com/images/IboXkkbvfJCb1boypbY2oOOfUE.png?width=494&height=202',
    alt: "Women's World Banking logo",
    width: 140,
    height: 57,
  },
  {
    id: 'women-for-women',
    name: 'Women for Women International',
    src: 'https://framerusercontent.com/images/AvEvYH7jwvxjelHYL0Jtl42XIA.png?width=500&height=95',
    alt: 'Women for Women International logo',
    width: 303,
    height: 58,
  },
];

const MAYA_PORTRAIT_URL =
  'https://framerusercontent.com/images/rFzMzCfyuBIKfs6bEHNzUglIrk.png?width=1200&height=1600';

/**
 * Section 05 — Success Story + Our Partners (Cream-alt background + white arch-top partners block).
 */
export function SuccessStorySection() {
  const portraitPatternId = useId();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <section
      id="success-story"
      aria-labelledby="success-story-quote"
      className="overflow-x-clip bg-cream-alt"
    >
      {/* Part 1: Her Story */}
      <Container size="main" className="pb-20 pt-20 md:pb-[160px] md:pt-[140px]">
        <RevealOnScroll direction="up">
          <EyebrowBadge tone="pink">HER STORY</EyebrowBadge>
        </RevealOnScroll>

        {/* Quote H2 overlapping the upper-left corner of the notched portrait */}
        <RevealOnScroll
          direction="up"
          delay={0.08}
          className="relative z-10 mt-6 lg:ml-[104px]"
        >
          <h2
            id="success-story-quote"
            className="type-h2 max-w-[684px] text-maroon indent-[110px] sm:indent-[140px]"
          >
            “I Stopped Waiting Until I Felt Ready. I Started Making Decisions.”
          </h2>
        </RevealOnScroll>

        {/* Content Row: Notched Speech-Bubble Portrait + Story Summary & Closing H4 */}
        <div className="mt-8 flex flex-col items-start gap-8 lg:-mt-8 lg:flex-row lg:gap-[42px]">
          <ScrollParallax
            yRange={isDesktop ? [75, -55] : [0, 0]}
            className="w-full max-w-[466px] shrink-0 lg:ml-[322px]"
          >
            <svg
              viewBox="0 0 465.767 628"
              preserveAspectRatio="none"
              className="block h-auto w-full"
              role="img"
              aria-label="Portrait of Maya, leadership program graduate"
            >
              <title>Portrait of Maya, leadership program graduate</title>
              <defs>
                <pattern
                  id={portraitPatternId}
                  width="100%"
                  height="100%"
                  patternContentUnits="objectBoundingBox"
                >
                  <image
                    width="1"
                    height="1"
                    href={MAYA_PORTRAIT_URL}
                    preserveAspectRatio="none"
                    transform="translate(-0.0053004291845494085, 0) scale(1.0107296137339057, 1)"
                  />
                </pattern>
              </defs>
              <path
                d="M 0 0 L 465.302 0 C 465.302 173.418 482.413 314 309.039 314 C 482.413 314 465.302 454.582 465.302 628 L 0 628 Z"
                fill={`url(#${portraitPatternId})`}
              />
            </svg>
          </ScrollParallax>

          <ScrollParallax
            yRange={isDesktop ? [-45, 35] : [0, 0]}
            className="w-full lg:max-w-300 lg:pt-16"
          >
            <div className="flex flex-col gap-6">
              <p className="type-story-caption text-muted">
                AFTER JOINING OUR LEADERSHIP PROGRAM, MAYA FOUND THE SUPPORT AND DIRECTION SHE
                NEEDED TO TAKE HER NEXT CAREER STEP.
              </p>
              <h4 className="type-h4 text-ink indent-[96px] sm:indent-[116px]">
                Today, she leads a small product team and is building a project of her own.
              </h4>
            </div>
          </ScrollParallax>
        </div>
      </Container>

      {/* Part 2: Our Partners (White rounded-top arch block) */}
      <div className="rounded-arch-top bg-white pb-16 pt-16 md:pb-[96px] md:pt-[100px]">
        <Container size="main">
          <div className="mb-12 flex flex-col items-start justify-between gap-8 md:mb-[72px] md:flex-row">
            <RevealOnScroll direction="up">
              <EyebrowBadge tone="orange">OUR PARTNERS</EyebrowBadge>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.08} className="w-full md:w-auto">
              <h2 className="type-h2 max-w-700 text-ink indent-[110px] sm:indent-[140px]">
                Trusted By Organizations That Invest In Women.
              </h2>
            </RevealOnScroll>
          </div>
        </Container>

        {/* Infinite Partner Logo Marquee with subtle horizontal edge fade */}
        <div className="mx-auto max-w-[1440px] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <MarqueeLoop durationSeconds={32} gap="84px" pauseOnHover>
            {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
              <div
                key={`${logo.id}-${idx}`}
                className="flex shrink-0 items-center justify-center"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="block h-auto shrink-0 object-contain"
                  style={{ width: `${logo.width}px`, height: `${logo.height}px` }}
                />
              </div>
            ))}
          </MarqueeLoop>
        </div>
      </div>
    </section>
  );
}
