import { useState } from 'react';
import { motion } from 'framer-motion';
import { Container, EditorialLink, EyebrowBadge } from '@/components/ui';
import {
  FRAMER_SPRING_REVEAL,
  FRAMER_SPRING_SNAPPY,
  RevealOnScroll,
  StaggerGroup,
  StaggerItem,
} from '@/motion';

interface ProgramItem {
  id: string;
  title: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  imagePositionClass: string;
  cardBgClass: string;
}

const PROGRAMS: ProgramItem[] = [
  {
    id: 'workshops',
    title: 'Workshops',
    description: 'Practical Workshops For Building Skills That Move Careers Forward.',
    href: '#workshops',
    imageSrc:
      'https://framerusercontent.com/images/uCdz7a5zQNJbKggRwj4j6dg3IPA.png?scale-down-to=1024&width=1080&height=1346',
    imageAlt: 'Women participating in a practical workshop session',
    imagePositionClass: 'object-center',
    cardBgClass: 'bg-brand-pink',
  },
  {
    id: 'internships',
    title: 'Internships',
    description: 'Real Work Experience That Helps Women Start Their Careers.',
    href: '#internships',
    imageSrc:
      'https://framerusercontent.com/images/7mFCieXKUkjwFrOzQr10blzblc.png?width=1171&height=721',
    imageAlt: 'Woman smiling at a desk during her internship',
    imagePositionClass: 'object-center',
    cardBgClass: 'bg-brand-yellow-bright',
  },
  {
    id: 'fellowships',
    title: 'Fellowships',
    description: 'A Fellowship For Women Ready To Grow Into Leadership.',
    href: '#fellowships',
    imageSrc:
      'https://framerusercontent.com/images/A8TWxz9565zHUQEDRPpngiuwTg.png?width=800&height=1200',
    imageAlt: 'Three women fellows standing together in a studio',
    imagePositionClass: 'object-top',
    cardBgClass: 'bg-brand-peach',
  },
];

interface ProgramCardProps {
  program: ProgramItem;
}

function ProgramCard({ program }: ProgramCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <article
      className="group relative flex flex-col overflow-hidden bg-maroon md:h-[569px]"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      onFocus={() => setIsExpanded(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsExpanded(false);
        }
      }}
    >
      {/* Photo container: 367px on mobile, 512px behind overlay bar on desktop */}
      <div className="h-[367px] w-full shrink-0 overflow-hidden md:h-[512px]">
        <motion.img
          src={program.imageSrc}
          alt={program.imageAlt}
          className={`h-full w-full object-cover ${program.imagePositionClass}`}
          animate={{ scale: isExpanded ? 1.04 : 1 }}
          transition={FRAMER_SPRING_REVEAL}
        />
      </div>

      {/* Colored bottom card panel: always expanded on mobile, collapses to 72px title bar on desktop at rest */}
      <div
        className={`${program.cardBgClass} flex flex-col justify-start px-6 py-5 text-ink md:absolute md:inset-x-0 md:bottom-0 md:min-h-[72px]`}
      >
        <h4 className="type-h4 text-ink">{program.title}</h4>

        {/* Mobile always-visible copy & link */}
        <div className="mt-3 flex flex-col gap-4 md:hidden">
          <p className="type-body-lg text-ink">{program.description}</p>
          <div>
            <EditorialLink
              href={program.href}
              variant="inline"
              underline="dotted"
              className="after:absolute after:inset-0"
            >
              FIND OUR MORE
            </EditorialLink>
          </div>
        </div>

        {/* Desktop hover/focus expandable copy & link */}
        <motion.div
          className="hidden overflow-hidden md:block"
          initial={false}
          animate={{
            height: isExpanded ? 'auto' : 0,
            opacity: isExpanded ? 1 : 0,
            marginTop: isExpanded ? 12 : 0,
          }}
          transition={FRAMER_SPRING_SNAPPY}
        >
          <div className="flex flex-col gap-4 pb-1">
            <p className="type-body-lg text-ink">{program.description}</p>
            <div>
              <EditorialLink
                href={program.href}
                variant="inline"
                underline="dotted"
                className="after:absolute after:inset-0"
              >
                FIND OUR MORE
              </EditorialLink>
            </div>
          </div>
        </motion.div>
      </div>
    </article>
  );
}

/**
 * Section 04 — Programs (Maroon background, 3-column program cards grid).
 */
export function ProgramsSection() {
  return (
    <section
      id="programs"
      aria-labelledby="programs-heading"
      className="overflow-x-clip bg-maroon py-20 md:py-[120px]"
    >
      <Container size="main">
        {/* Top Header Row: Left Eyebrow + Right Indented H2 */}
        <div className="mb-12 flex flex-col items-start justify-between gap-8 md:mb-[72px] md:flex-row">
          <RevealOnScroll direction="up">
            <EyebrowBadge tone="orange">WHAT WE OFFER</EyebrowBadge>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.08} className="w-full md:w-auto">
            <h2
              id="programs-heading"
              className="type-h2 max-w-700 text-brand-peach-text indent-[130px] sm:indent-[140px]"
            >
              Programs Designed To Help Women Move Forward.
            </h2>
          </RevealOnScroll>
        </div>

        {/* 3-Column Program Cards Grid */}
        <StaggerGroup
          stagger={0.08}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {PROGRAMS.map((program) => (
            <StaggerItem key={program.id} direction="left">
              <ProgramCard program={program} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
