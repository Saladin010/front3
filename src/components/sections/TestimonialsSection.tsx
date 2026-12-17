import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Container, EyebrowBadge } from '@/components/ui';
import { FRAMER_SPRING_SNAPPY, RevealOnScroll } from '@/motion';

interface TestimonialItem {
  id: string;
  author: string;
  quote: string;
  image: string;
  imageAlt: string;
  cardBgClass: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'elizabeth-yellow',
    author: 'ELIZABETH',
    quote:
      '“The program gave me practical tools, but the biggest change was how I started seeing myself.”',
    image:
      'https://framerusercontent.com/images/7mFCieXKUkjwFrOzQr10blzblc.png?width=1171&height=721',
    imageAlt: 'Portrait of Elizabeth smiling',
    cardBgClass: 'bg-brand-yellow',
  },
  {
    id: 'elizabeth-pink',
    author: 'ELIZABETH',
    quote:
      '“The program gave me practical tools, but the biggest change was how I started seeing myself.”',
    image:
      'https://framerusercontent.com/images/qbK2f1NyWDhV0Aebb0yLc3QWc.png?width=2944&height=3924',
    imageAlt: 'Portrait of Elizabeth smiling in blue shirt',
    cardBgClass: 'bg-brand-pink',
  },
  {
    id: 'elizabeth-lavender',
    author: 'ELIZABETH',
    quote:
      '“The program gave me practical tools, but the biggest change was how I started seeing myself.”',
    image:
      'https://framerusercontent.com/images/WaoouEd0NCwuJIMF4aGb8SP9kA.jpg?width=1200&height=1200',
    imageAlt: 'Portrait of Elizabeth smiling in daylight',
    cardBgClass: 'bg-brand-lavender',
  },
  {
    id: 'elizabeth-peach',
    author: 'ELIZABETH',
    quote:
      '“The program gave me practical tools, but the biggest change was how I started seeing myself.”',
    image:
      'https://framerusercontent.com/images/A8TWxz9565zHUQEDRPpngiuwTg.png?width=800&height=1200',
    imageAlt: 'Portrait of a program participant',
    cardBgClass: 'bg-brand-peach',
  },
];

// Duplicate first slide at the end so desktop 2-up view shows Yellow + Pink at index 3 cleanly.
const CAROUSEL_SLIDES: TestimonialItem[] = [...TESTIMONIALS, TESTIMONIALS[0]];

const BACK_ARROW_URL =
  'https://framerusercontent.com/images/8UFadWtcntQlvrFgLVdxJIBsQZ4.png?width=172&height=120';
const NEXT_ARROW_URL =
  'https://framerusercontent.com/images/c3lZjw4qYoRQCufeXvYnQ234.png?width=172&height=120';

const QUOTE_NOTCH_CLIP_PATH =
  'polygon(0% 0%, 100% 0%, 100% 58.25%, 65% 100%, 31.5% 100%, 51% 63.11%, 0% 63.11%)';

/**
 * Section 07 — Testimonials.
 * Maroon background, orange "Testomionals" eyebrow, peach indented H2,
 * interactive horizontal slideshow of testimonial cards with notched quotation portraits,
 * and centered prev/next navigation buttons.
 */
export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 768px)');
    const onChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);
    setIsDesktop(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  const totalSlides = TESTIMONIALS.length;
  const stepPercent = isDesktop ? 50 : 100;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section
      id="testimonials"
      data-section-index="7"
      data-section-name="Testimonials"
      className="bg-maroon px-5 pt-12 pb-11 sm:px-8 lg:pt-[120px] lg:pb-[66px]"
    >
      <Container size="main" padding="none">
        {/* Header row: orange eyebrow on left, peach indented H2 on right */}
        <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between">
          <RevealOnScroll direction="up" className="lg:mt-4">
            <EyebrowBadge tone="orange">Testomionals</EyebrowBadge>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.08} className="lg:ml-auto lg:w-[600px]">
            <h2 className="type-h2 text-brand-peach-text [text-indent:132px] lg:[text-indent:140px]">
              What Women Say About Our Programs.
            </h2>
          </RevealOnScroll>
        </div>

        {/* Horizontal testimonial slideshow viewport */}
        <div
          className="mt-9 overflow-hidden lg:mt-[72px]"
          aria-roledescription="carousel"
          aria-label="Program testimonials"
          data-active-index={activeIndex}
        >
          <motion.ul
            className="-mx-1.5 flex list-none p-0 m-0"
            initial={false}
            animate={{ x: `${-activeIndex * stepPercent}%` }}
            transition={FRAMER_SPRING_SNAPPY}
          >
            {CAROUSEL_SLIDES.map((item, idx) => (
              <li
                key={`${item.id}-${idx}`}
                className="w-full shrink-0 px-1.5 md:w-1/2"
              >
                <article
                  className={`flex min-h-[481px] flex-col justify-between p-6 md:min-h-0 md:h-[373px] md:flex-row md:items-stretch md:justify-between md:p-8 ${item.cardBgClass}`}
                >
                  <div className="flex flex-col justify-between gap-6 md:max-w-[325px] md:gap-0">
                    <p className="font-sans text-[14px] font-bold uppercase leading-[1.2] tracking-tight text-ink md:text-[16px]">
                      {item.author}
                    </p>
                    <h4 className="type-h4 text-ink">{item.quote}</h4>
                  </div>

                  <div className="mt-6 h-[230px] w-[149px] shrink-0 self-end md:mt-0 md:h-[309px] md:w-[200px] md:self-center">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover object-top"
                      style={{ clipPath: QUOTE_NOTCH_CLIP_PATH }}
                    />
                  </div>
                </article>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Centered prev/next circular navigation buttons */}
        <div className="mt-4 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            data-testid="testimonial-prev"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
          >
            <img
              src={BACK_ARROW_URL}
              alt=""
              className="h-10 w-10 object-contain"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            data-testid="testimonial-next"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
          >
            <img
              src={NEXT_ARROW_URL}
              alt=""
              className="h-10 w-10 object-contain"
              aria-hidden="true"
            />
          </button>
        </div>
      </Container>
    </section>
  );
}
