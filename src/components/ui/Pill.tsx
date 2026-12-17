import type { HTMLAttributes, ReactNode } from 'react';

/* === 1. Eyebrow Speech-Tag Badge (e.g. OUR IMPACT, WHAT WE OFFER, HER STORY) === */
export type EyebrowTone = 'orange' | 'pink';

interface EyebrowBadgeProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  tone?: EyebrowTone;
}

const EYEBROW_TONES: Record<EyebrowTone, string> = {
  orange: 'bg-brand-orange text-ink',
  pink: 'bg-brand-pink-soft text-ink',
};

export function EyebrowBadge({
  children,
  tone = 'orange',
  className = '',
  ...rest
}: EyebrowBadgeProps) {
  return (
    <div
      className={`relative inline-flex w-fit items-center rounded-eyebrow px-4 py-2.5 type-eyebrow ${EYEBROW_TONES[tone]} ${className}`}
      {...rest}
    >
      <span>{children}</span>
      {/* Speech-bubble bottom-left notch matching section-02/04/05/06/08 screenshots */}
      <svg
        width="10"
        height="8"
        viewBox="0 0 10 8"
        fill="currentColor"
        className={`absolute -bottom-2 left-0 ${tone === 'orange' ? 'text-brand-orange' : 'text-brand-pink-soft'}`}
        aria-hidden="true"
      >
        <path d="M0 0H10L0 8V0Z" />
      </svg>
    </div>
  );
}

/* === 2. Program Marquee Pill (SKILLS, LEADERSHIP, MENTORSHIP, OPPORTUNITY, COMMUNITY, CAREER) === */
export type ProgramPillTone =
  | 'skills'
  | 'leadership'
  | 'mentorship'
  | 'opportunity'
  | 'community'
  | 'career';

interface ProgramPillProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  tone?: ProgramPillTone;
  icon?: ReactNode;
}

const PROGRAM_PILL_TONES: Record<ProgramPillTone, string> = {
  skills: 'bg-brand-orange text-ink',
  leadership: 'bg-brand-yellow text-ink',
  mentorship: 'bg-brand-purple-deep text-brand-lilac',
  opportunity: 'bg-maroon text-brand-blush',
  community: 'bg-brand-pink text-maroon',
  career: 'bg-brand-lime text-brand-forest',
};

export function ProgramPill({
  children,
  tone = 'skills',
  icon,
  className = '',
  ...rest
}: ProgramPillProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 rounded-pill px-5 py-2.5 type-button uppercase ${PROGRAM_PILL_TONES[tone]} ${className}`}
      {...rest}
    >
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}

/* === 3. Impact Stat Half-Capsule Pill (6+, 80%, 500+) === */
export type StatPillTone = 'peach' | 'coral' | 'maroon';

interface StatPillProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  label: string;
  tone?: StatPillTone;
}

const STAT_PILL_TONES: Record<StatPillTone, string> = {
  peach: 'bg-brand-peach-light text-maroon',
  coral: 'bg-brand-coral text-maroon',
  maroon: 'bg-maroon-stat text-brand-peach-text',
};

export function StatPill({
  value,
  label,
  tone = 'peach',
  className = '',
  ...rest
}: StatPillProps) {
  return (
    <div
      className={`inline-flex items-center gap-4 rounded-stat-pill px-8 py-5 ${STAT_PILL_TONES[tone]} ${className}`}
      {...rest}
    >
      <span className="type-stat">{value}</span>
      <span className="type-stat-label">{label}</span>
    </div>
  );
}
