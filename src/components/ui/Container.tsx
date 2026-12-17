import type { ElementType, HTMLAttributes, ReactNode } from 'react';

export type ContainerSize = 'main' | 'wide' | 'content' | 'cta' | 'narrow';
export type ContainerPadding = 'default' | 'wide' | 'none';

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  as?: ElementType;
  size?: ContainerSize;
  padding?: ContainerPadding;
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
  main: 'max-w-container', // 1280px
  wide: 'max-w-[1440px]',
  content: 'max-w-content-lg', // 1200px
  cta: 'max-w-cta', // 822px
  narrow: 'max-w-700', // 700px
};

const PADDING_CLASSES: Record<ContainerPadding, string> = {
  default: 'px-4 sm:px-8',
  wide: 'px-4 sm:px-8 lg:px-16',
  none: 'px-0',
};

/**
 * Layout container mapped to _reference/tokens.json max-widths and horizontal section padding.
 */
export function Container({
  children,
  as: Component = 'div',
  size = 'main',
  padding = 'default',
  className = '',
  ...rest
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto w-full ${SIZE_CLASSES[size]} ${PADDING_CLASSES[padding]} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
