import { Container, EyebrowBadge, StatPill, type StatPillTone } from '@/components/ui';
import { RevealOnScroll, StaggerGroup, StaggerItem } from '@/motion';

interface ImpactStatItem {
  value: string;
  label: string;
  tone: StatPillTone;
  widthClass: string;
}

const IMPACT_STATS: ImpactStatItem[] = [
  {
    value: '6+',
    label: 'YEARS RUNNING',
    tone: 'peach',
    widthClass: 'w-[272px] sm:w-[440px] lg:w-[715px]',
  },
  {
    value: '80%',
    label: 'JOB PLACEMENT RATE',
    tone: 'coral',
    widthClass: 'w-[305px] sm:w-[560px] lg:w-[865px]',
  },
  {
    value: '500+',
    label: 'WOMEN EMPOWERED',
    tone: 'maroon',
    widthClass: 'w-[348px] sm:w-[680px] lg:w-[1025px]',
  },
];

/**
 * Section 02: Impact Content section with cream surface, OUR IMPACT eyebrow,
 * indented Recoleta headline, subtitle, and 3 right-aligned half-capsule StatPills.
 */
export function ImpactSection() {
  return (
    <section
      id="our-impact"
      className="overflow-hidden bg-cream pb-20 pt-16 lg:pb-[120px] lg:pt-[96px]"
    >
      {/* Top editorial copy */}
      <Container size="main" padding="default">
        <div className="flex flex-col gap-8">
          <RevealOnScroll direction="up">
            <EyebrowBadge tone="orange">OUR IMPACT</EyebrowBadge>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.08}>
            <h3 className="type-h3 max-w-525 indent-[96px] text-ink sm:indent-24 lg:indent-[136px]">
              The Impact We’ve Made In Women’s Empowerment.
            </h3>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.14}>
            <p className="ml-12 max-w-260 font-recoleta-semibold text-[16px] font-semibold capitalize leading-[1.3] tracking-[0.02em] text-muted sm:ml-24 sm:max-w-300 lg:ml-[160px] lg:text-[18px]">
              Six Years Of Creating Opportunities For Women To Learn, Work, Lead, And Grow.
            </p>
          </RevealOnScroll>
        </div>
      </Container>

      {/* Right-aligned half-capsule StatPills ending 64px from desktop right edge, flush on mobile */}
      <StaggerGroup
        stagger={0.1}
        className="mt-12 flex flex-col items-end lg:mt-16 lg:pr-[64px]"
      >
        {IMPACT_STATS.map((stat) => (
          <StaggerItem
            key={stat.value}
            direction="left"
            offset={120}
            className="flex w-full justify-end"
          >
            <StatPill
              value={stat.value}
              label={stat.label}
              tone={stat.tone}
              className={`!flex flex-col items-center justify-center !gap-4 py-7 pl-8 pr-6 md:flex-row md:justify-start md:!gap-6 md:py-9 md:pl-14 md:pr-8 [&_.type-stat-label]:font-semibold ${stat.widthClass}`}
            />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
