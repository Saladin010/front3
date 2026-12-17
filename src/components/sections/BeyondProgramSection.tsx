import { Container, EyebrowBadge } from '@/components/ui';
import { RevealOnScroll, ScrollParallax, StaggerGroup, StaggerItem } from '@/motion';

interface BeyondFeature {
  title: string;
  description: string;
}

const BEYOND_FEATURES: BeyondFeature[] = [
  {
    title: 'Practical Experience',
    description:
      'Work on real projects that turn new skills into experience you can use.',
  },
  {
    title: 'Personal Mentorship',
    description:
      'Learn alongside mentors who can offer guidance, feedback, and perspective.',
  },
  {
    title: 'Career Connections',
    description:
      'Meet employers, peers, and partners who can open doors to what comes next.',
  },
];

const BEYOND_IMAGE_URL =
  'https://framerusercontent.com/images/0H5b1OmkbHrH2iViP2lWasduIMY.png?scale-down-to=512&width=735&height=490';

/**
 * Four-petal pinwheel bullet icon used beside each Beyond the Program feature title.
 */
function PinwheelBulletIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 39L24 4L47 30L61 4L96 24L70 47L96 61L76 96L53 70L39 96L4 76L30 53Z" />
    </svg>
  );
}

/**
 * Large lavender 4-petal decorative shape anchored to the bottom-left of the Section 06 photo.
 */
function LavenderPinwheelShape({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 39L24 4L47 30L61 4L96 24L70 47L96 61L76 96L53 70L39 96L4 76L30 53Z" />
    </svg>
  );
}

/**
 * Section 06 — Beyond the Program.
 * Cream background, eyebrow + indented H2, left photo with parallax lavender pinwheel,
 * and right-column feature rows with pinwheel bullet icons and dotted dividers.
 */
export function BeyondProgramSection() {
  return (
    <section
      id="beyond-the-program"
      data-section-index="6"
      data-section-name="Beyond the Program"
      className="bg-cream px-4 pt-[72px] pb-24 sm:px-8 lg:py-[160px]"
    >
      <Container size="main" padding="none" className="flex flex-col gap-12 lg:gap-[72px]">
        {/* Header row: top-left eyebrow, top-right indented H2 */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <RevealOnScroll direction="up">
            <EyebrowBadge tone="orange">BEYOND THE PROGRAM</EyebrowBadge>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.08} className="lg:ml-auto lg:w-[580px]">
            <h2 className="type-h2 text-ink [text-indent:120px] lg:[text-indent:140px]">
              Support That Goes Beyond The Classroom.
            </h2>
          </RevealOnScroll>
        </div>

        {/* Two-column body: left photo + lavender shape, right 3 feature items */}
        <div className="flex flex-col gap-16 lg:flex-row lg:items-start lg:gap-[160px]">
          {/* Left column: portrait photo + bottom-left parallax lavender shape */}
          <div className="relative w-full max-w-[448px] shrink-0">
            <ScrollParallax yRange={[48, -48]} className="w-full">
              <div className="overflow-hidden">
                <img
                  src={BEYOND_IMAGE_URL}
                  alt="Woman in an orange sweater writing on sticky notes during a brainstorming session"
                  className="h-[518px] w-full object-cover object-center lg:h-[498px] lg:w-[448px]"
                />
              </div>
            </ScrollParallax>

            <div className="pointer-events-none absolute -bottom-4 left-0 z-10 lg:-bottom-12 lg:-left-1">
              <ScrollParallax yRange={[24, -24]} rotateRange={[-16, 16]}>
                <LavenderPinwheelShape className="h-[97px] w-[96px] text-brand-lavender lg:h-[120px] lg:w-[120px]" />
              </ScrollParallax>
            </div>
          </div>

          {/* Right column: 3 feature items separated by subtle dotted dividers */}
          <StaggerGroup className="flex w-full flex-1 flex-col">
            {BEYOND_FEATURES.map((feature, index) => (
              <StaggerItem
                key={feature.title}
                direction="up"
                className={`border-b border-dotted border-border-subtle pb-8 ${
                  index === 0 ? 'pt-0 lg:pt-3' : 'pt-7 lg:pt-6'
                } lg:pb-9`}
              >
                <div className="flex flex-col gap-4 pl-4 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
                  <div className="flex items-start gap-3 lg:w-[270px] lg:shrink-0">
                    <PinwheelBulletIcon className="mt-2 h-[18px] w-[18px] shrink-0 text-ink" />
                    <h4 className="type-h4 max-w-[160px] text-ink lg:max-w-[200px]">{feature.title}</h4>
                  </div>

                  <h5 className="type-h5 pl-8 text-muted lg:mt-[72px] lg:w-[327px] lg:pl-0">
                    {feature.description}
                  </h5>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Container>
    </section>
  );
}
