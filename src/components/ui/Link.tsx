import { useState, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { FRAMER_SPRING_SNAPPY } from '@/motion';

export type LinkVariant = 'nav' | 'footer' | 'uppercase' | 'register' | 'inline';

interface EditorialLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: LinkVariant;
  underline?: 'none' | 'solid' | 'dotted';
  showArrow?: boolean;
}

const VARIANT_CLASSES: Record<LinkVariant, string> = {
  nav: 'type-nav-link text-maroon hover:opacity-75 transition-opacity duration-200',
  footer: 'type-nav-link text-white hover:text-brand-peach-text transition-colors duration-200',
  uppercase:
    'type-label-sm text-muted hover:text-ink transition-colors duration-200 border-b border-muted hover:border-ink pb-0.5',
  register: 'type-register text-ink inline-flex items-center justify-between w-full',
  inline: 'type-label-wide text-ink border-b border-dotted border-ink pb-0.5 hover:opacity-75 transition-opacity duration-200',
};

const UNDERLINE_OVERRIDE: Record<'none' | 'solid' | 'dotted', string> = {
  none: 'border-b-0 pb-0',
  solid: 'border-b border-solid pb-0.5',
  dotted: 'border-b border-dotted pb-0.5',
};

/**
 * Editorial Link primitive covering Nav, Footer, VIEW ALL (muted -> ink delta),
 * FIND OUT MORE (dotted), and Register (arrow shift) patterns.
 */
export function EditorialLink({
  children,
  variant = 'inline',
  underline,
  showArrow = false,
  className = '',
  ...rest
}: EditorialLinkProps) {
  const [hovered, setHovered] = useState(false);

  const underlineClass = underline ? UNDERLINE_OVERRIDE[underline] : '';

  return (
    <a
      className={`inline-flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange ${VARIANT_CLASSES[variant]} ${underlineClass} ${className}`}
      onMouseEnter={(e) => {
        setHovered(true);
        rest.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        rest.onMouseLeave?.(e);
      }}
      {...rest}
    >
      <span>{children}</span>
      {(showArrow || variant === 'register') && (
        <motion.svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          animate={{ x: hovered ? 4 : 0 }}
          transition={FRAMER_SPRING_SNAPPY}
        >
          <path
            d="M3 8H13M13 8L9 4M13 8L9 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      )}
    </a>
  );
}
