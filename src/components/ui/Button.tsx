import { useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { FRAMER_SPRING_SNAPPY, HOVER_DELTAS } from '@/motion';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'icon';

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  showDecorativeBadge?: boolean;
}

type ButtonAsButton = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

/**
 * Twelve-point starburst emblem matching the primary CTA Decorative Shape in Hero & CTA sections.
 */
function StarburstEmblem() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M30 16L25.18 18.46L28.12 23L22.72 22.72L23 28.12L18.46 25.18L16 30L13.54 25.18L9 28.12L9.28 22.72L3.88 23L6.82 18.46L2 16L6.82 13.54L3.88 9L9.28 9.28L9 3.88L13.54 6.82L16 2L18.46 6.82L23 3.88L22.72 9.28L28.12 9L25.18 13.54Z" />
    </svg>
  );
}

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow';

/**
 * Base Button primitive with exact tokens and Framer hover-delta physics from _reference/motion.json.
 */
export function Button({
  children,
  variant = 'primary',
  className = '',
  showDecorativeBadge = true,
  href,
  ...rest
}: ButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const content =
    variant === 'primary' ? (
      <span className="inline-flex items-stretch overflow-hidden">
        <span className="inline-flex items-center whitespace-nowrap bg-brand-yellow px-7 py-3.5 text-ink type-button transition-colors duration-200 group-hover:bg-brand-yellow-bright">
          {children}
        </span>
        {showDecorativeBadge && (
          <span
            className="inline-flex w-[52px] items-center justify-center bg-brand-purple text-plum-dark transition-colors duration-200"
            aria-hidden="true"
          >
            <motion.span
              className="inline-flex items-center justify-center rounded-full"
              initial={false}
              animate={{
                rotate: isHovered
                  ? HOVER_DELTAS.buttonShapeRestRotateDeg + HOVER_DELTAS.buttonShapeHoverRotateDeg
                  : HOVER_DELTAS.buttonShapeRestRotateDeg,
              }}
              transition={FRAMER_SPRING_SNAPPY}
            >
              <StarburstEmblem />
            </motion.span>
          </span>
        )}
      </span>
    ) : variant === 'secondary' ? (
      <span className="inline-flex items-center justify-center rounded-pill bg-ink px-6 py-3 text-cream type-button transition-colors duration-200 hover:bg-maroon">
        {children}
      </span>
    ) : variant === 'outline' ? (
      <span className="inline-flex items-center justify-center rounded-pill border border-border-subtle px-6 py-3 text-ink type-button transition-colors duration-200 hover:border-ink hover:bg-cream-warm">
        {children}
      </span>
    ) : (
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream-warm text-ink transition-transform duration-200 hover:scale-105">
        {children}
      </span>
    );

  const sharedClass = `group inline-flex cursor-pointer select-none items-center ${FOCUS_RING} ${className}`;

  if (typeof href === 'string') {
    const anchorProps = rest as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps>;
    return (
      <a
        href={href}
        className={sharedClass}
        onMouseEnter={(e) => {
          setIsHovered(true);
          anchorProps.onMouseEnter?.(e);
        }}
        onMouseLeave={(e) => {
          setIsHovered(false);
          anchorProps.onMouseLeave?.(e);
        }}
        {...anchorProps}
      >
        {content}
      </a>
    );
  }

  const buttonProps = rest as Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps>;
  return (
    <button
      type={buttonProps.type ?? 'button'}
      className={sharedClass}
      onMouseEnter={(e) => {
        setIsHovered(true);
        buttonProps.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setIsHovered(false);
        buttonProps.onMouseLeave?.(e);
      }}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
