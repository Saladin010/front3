import { useState } from 'react';
import { motion } from 'framer-motion';
import { Container, EditorialLink, EyebrowBadge } from '@/components/ui';
import { FRAMER_SPRING_SNAPPY, HOVER_DELTAS, RevealOnScroll, StaggerGroup, StaggerItem } from '@/motion';

type EventCardTone = 'lavender' | 'lime-soft' | 'peach';

interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  price: string;
  tone: EventCardTone;
  href: string;
}

const CARD_TONE_CLASSES: Record<EventCardTone, string> = {
  lavender: 'bg-brand-lavender',
  'lime-soft': 'bg-brand-lime-soft',
  peach: 'bg-brand-peach',
};

const UPCOMING_EVENTS: EventItem[] = [
  {
    id: 'strong-communities',
    title: 'Women Who Build Strong Communities',
    description:
      'An evening of conversations with women building careers, businesses, and stronger communities. "An evening of conversations with women building careers, businesses, and stronger communities."',
    date: '2026-10-18',
    time: '18:00–20:00',
    location: 'London',
    price: 'Free',
    tone: 'lavender',
    href: '#events',
  },
  {
    id: 'career-conversations',
    title: "Career Conversations for women's",
    description:
      'Practical advice on career moves, interviews, workplace confidence, and finding the right opportunities.',
    date: '2026-11-06',
    time: '18:00–19:30',
    location: 'Online',
    price: 'Free',
    tone: 'lime-soft',
    href: '#events',
  },
  {
    id: 'women-in-leadership',
    title: 'Women In Leadership to lead',
    description:
      'Practical advice on career moves, interviews, workplace confidence, and finding the right opportunities.',
    date: '2026-11-21',
    time: '14:00–16:00',
    location: 'London',
    price: 'Free',
    tone: 'peach',
    href: '#events',
  },
];

function CalendarIcon() {
  return (
    <svg
      width="12"
      height="14"
      viewBox="0 0 12 13.333"
      fill="currentColor"
      className="h-[13.3px] w-3 shrink-0 text-[#8C8C8C]"
      aria-hidden="true"
    >
      <path d="M 1.333 13.333 C 0.967 13.333 0.653 13.203 0.392 12.942 C 0.131 12.681 0 12.367 0 12 L 0 2.667 C 0 2.3 0.131 1.986 0.392 1.725 C 0.653 1.464 0.967 1.334 1.333 1.333 L 2 1.333 L 2 0 L 3.333 0 L 3.333 1.333 L 8.667 1.333 L 8.667 0 L 10 0 L 10 1.333 L 10.667 1.333 C 11.033 1.333 11.347 1.464 11.609 1.725 C 11.87 1.987 12 2.3 12 2.667 L 12 12 C 12 12.367 11.87 12.681 11.609 12.942 C 11.348 13.203 11.034 13.334 10.667 13.333 Z M 1.333 12 L 10.667 12 L 10.667 5.333 L 1.333 5.333 Z M 1.333 4 L 10.667 4 L 10.667 2.667 L 1.333 2.667 Z M 1.333 4 L 1.333 2.667" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      className="h-3 w-3 shrink-0 overflow-visible text-[#8C8C8C]"
      aria-hidden="true"
    >
      <path
        d="M 6 2.4 L 6 6 L 9 6 M 6 0 C 9.314 0 12 2.686 12 6 C 12 9.314 9.314 12 6 12 C 2.686 12 0 9.314 0 6 C 0 2.686 2.686 0 6 0 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      width="12"
      height="15"
      viewBox="0 0 12 15.007"
      fill="currentColor"
      className="h-[15px] w-3 shrink-0 text-[#8C8C8C]"
      aria-hidden="true"
    >
      <path d="M 9 6.007 C 9 4.35 7.658 3.007 6 3.007 C 4.343 3.007 3 4.35 3 6.007 C 3 7.665 4.343 9.007 6 9.007 C 7.658 9.007 9 7.665 9 6.007 M 4.5 6.007 C 4.5 5.182 5.175 4.507 6 4.507 C 6.825 4.507 7.5 5.182 7.5 6.007 C 7.5 6.832 6.825 7.507 6 7.507 C 5.175 7.507 4.5 6.832 4.5 6.007" />
      <path d="M 5.565 14.865 C 5.693 14.955 5.85 15.007 6 15.007 C 6.15 15.007 6.308 14.962 6.435 14.865 C 6.66 14.7 12.023 10.837 12 6 C 12 2.692 9.308 0 6 0 C 2.693 0 0 2.692 0 6 C -0.022 10.83 5.34 14.7 5.565 14.865 M 6 1.507 C 8.483 1.507 10.5 3.525 10.5 6.007 C 10.515 9.337 7.208 12.33 6 13.312 C 4.793 12.33 1.485 9.345 1.5 6.007 C 1.5 3.525 3.518 1.507 6 1.507" />
    </svg>
  );
}

function TicketPriceIcon() {
  return (
    <svg
      width="7"
      height="12"
      viewBox="0 0 7.2 12"
      fill="currentColor"
      className="h-3 w-[7.2px] shrink-0 text-[#8C8C8C]"
      aria-hidden="true"
    >
      <path d="M 1.2 8.1 L 0 8.1 C 0 9.654 1.458 10.572 3 10.764 L 3 12 L 4.2 12 L 4.2 10.758 C 5.55 10.578 7.2 9.804 7.2 8.1 C 7.2 6.396 5.55 5.622 4.2 5.442 L 4.2 2.46 C 4.998 2.604 6 3.024 6 3.9 L 7.2 3.9 C 7.2 2.196 5.55 1.422 4.2 1.242 L 4.2 0 L 3 0 L 3 1.242 C 1.65 1.422 0 2.196 0 3.9 C 0 5.604 1.602 6.366 3 6.558 L 3 9.54 C 2.13 9.39 1.2 8.928 1.2 8.1 M 6 8.1 C 6 8.976 4.998 9.396 4.2 9.54 L 4.2 6.66 C 4.998 6.804 6 7.224 6 8.1 M 1.2 3.9 C 1.2 3.024 2.202 2.604 3 2.46 L 3 5.34 C 2.178 5.19 1.2 4.74 1.2 3.9" />
    </svg>
  );
}

function DottedArrowIcon({ isHovered }: { isHovered: boolean }) {
  return (
    <motion.svg
      width="26"
      height="15"
      viewBox="0 0 26.001 14.728"
      fill="currentColor"
      className="h-[15px] w-[26px] shrink-0 overflow-visible text-ink"
      aria-hidden="true"
      initial={false}
      animate={{ x: isHovered ? 4 : 0 }}
      transition={FRAMER_SPRING_SNAPPY}
    >
      <path d="M 25.707 8.083 C 26.097 7.693 26.097 7.06 25.707 6.669 L 19.343 0.305 C 19.092 0.045 18.72 -0.059 18.37 0.033 C 18.021 0.124 17.748 0.397 17.656 0.747 C 17.565 1.096 17.669 1.468 17.929 1.719 L 23.586 7.376 L 17.929 13.033 C 17.55 13.426 17.555 14.049 17.941 14.435 C 18.327 14.821 18.951 14.826 19.343 14.447 Z M 0 7.376 L 0 8.376 L 1.042 8.376 L 1.042 6.376 L 0 6.376 Z M 3.125 7.376 L 3.125 8.376 L 5.208 8.376 L 5.208 6.376 L 3.125 6.376 Z M 7.292 7.376 L 7.292 8.376 L 9.375 8.376 L 9.375 6.376 L 7.292 6.376 Z M 11.458 7.376 L 11.458 8.376 L 13.542 8.376 L 13.542 6.376 L 11.458 6.376 Z M 15.625 7.376 L 15.625 8.376 L 17.708 8.376 L 17.708 6.376 L 15.625 6.376 Z M 19.792 7.376 L 19.792 8.376 L 21.875 8.376 L 21.875 6.376 L 19.792 6.376 Z M 23.958 7.376 L 23.958 8.376 L 25 8.376 L 25 6.376 L 23.958 6.376 Z" />
    </motion.svg>
  );
}

function EventCard({ event }: { event: EventItem }) {
  const [isHovered, setIsHovered] = useState(false);
  const toneClass = CARD_TONE_CLASSES[event.tone];

  return (
    <a
      href={event.href}
      className="group flex h-full flex-col overflow-hidden bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Colored Header with 1.04 scale hover delta on inner graphic container */}
      <div className={`relative overflow-hidden ${toneClass}`}>
        <motion.div
          className="flex min-h-[134px] items-center px-6 py-7 will-change-transform"
          initial={false}
          animate={{ scale: isHovered ? HOVER_DELTAS.cardMediaScale : 1 }}
          transition={FRAMER_SPRING_SNAPPY}
        >
          <h3 className="type-h4 text-ink">{event.title}</h3>
        </motion.div>
      </div>

      {/* White Body */}
      <div className="flex flex-1 flex-col justify-between bg-white px-6 pb-8 pt-10">
        <p className="type-body-lg line-clamp-3 text-muted">{event.description}</p>

        <div className="mt-6">
          <div className="mb-6 border-b border-dotted border-muted" />
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2.5 text-muted">
            <span className="inline-flex items-center gap-1.5 type-meta">
              <CalendarIcon />
              <span>{event.date}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 type-meta">
              <ClockIcon />
              <span>{event.time}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 type-meta">
              <PinIcon />
              <span>{event.location}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 type-meta">
              <TicketPriceIcon />
              <span>{event.price}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Full-width Register Footer Bar */}
      <div className={`flex items-center justify-between px-6 py-4 ${toneClass}`}>
        <span className="type-register text-ink">Register</span>
        <DottedArrowIcon isHovered={isHovered} />
      </div>
    </a>
  );
}

/**
 * Section 08: Upcoming Events
 * Cream background, UPCOMING eyebrow, editorial H2, VIEW ALL link, and 3-column event cards grid.
 */
export function UpcomingEventsSection() {
  return (
    <section
      id="events"
      className="bg-cream px-4 pb-[96px] pt-[96px] sm:px-8 lg:pb-[160px] lg:pt-[120px]"
    >
      <Container size="main" padding="none" className="flex flex-col gap-12 lg:gap-[72px]">
        {/* Header Block */}
        <div className="flex flex-col gap-10 lg:gap-12">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row">
            <RevealOnScroll direction="up">
              <EyebrowBadge tone="orange">UPCOMING</EyebrowBadge>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.05} className="w-full lg:max-w-700">
              <h2 className="type-h2 text-ink [text-indent:8rem] lg:[text-indent:9rem]">
                Events Bringing Women Together To Learn And Connect.
              </h2>
            </RevealOnScroll>
          </div>

          <RevealOnScroll direction="up" delay={0.08} className="flex justify-end">
            <EditorialLink variant="uppercase" underline="dotted" href="#events">
              VIEW ALL
            </EditorialLink>
          </RevealOnScroll>
        </div>

        {/* 3-Column Event Cards Grid */}
        <StaggerGroup className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {UPCOMING_EVENTS.map((event) => (
            <StaggerItem key={event.id} direction="up" className="h-full">
              <EventCard event={event} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
