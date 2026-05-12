import { forwardRef } from 'react'
import { Link } from 'react-router-dom'

/**
 * Nested CTA with the "Button-in-Button" trailing icon pattern.
 *
 * Architecture:
 *  - Rounded pill button with generous padding.
 *  - Trailing icon (default: arrow) is nested inside its own circular
 *    wrapper, flush with the right inner padding.
 *  - Magnetic hover physics: button presses on :active, inner icon shifts
 *    diagonally and scales up on :hover, with a cinematic cubic-bezier.
 *  - Uses transform/opacity only (GPU-safe).
 *
 * Variants:
 *  - tone="dark"  → ink button on light surface (default)
 *  - tone="light" → cream button on dark surface
 *  - tone="ghost-light" → outlined on dark surface
 *  - tone="ghost-dark"  → outlined on light surface
 */

const toneStyles = {
  dark: {
    shell: 'bg-ink text-bg-primary hover:bg-accent',
    icon: 'bg-bg-primary/15 text-bg-primary group-hover:bg-bg-primary group-hover:text-ink',
  },
  light: {
    shell: 'bg-cream text-ink hover:bg-accent hover:text-cream',
    icon: 'bg-ink/10 text-ink group-hover:bg-ink group-hover:text-cream',
  },
  'ghost-light': {
    shell: 'border border-cream/40 text-cream hover:bg-cream hover:text-ink',
    icon: 'bg-cream/15 text-cream group-hover:bg-ink group-hover:text-cream',
  },
  'ghost-dark': {
    shell: 'border border-ink text-ink hover:bg-ink hover:text-bg-primary',
    icon: 'bg-ink/10 text-ink group-hover:bg-bg-primary group-hover:text-ink',
  },
}

const NestedCTA = forwardRef(function NestedCTA(
  {
    to,
    href,
    children,
    icon = '→',
    tone = 'dark',
    size = 'md',
    className = '',
    ...rest
  },
  ref
) {
  const styles = toneStyles[tone] ?? toneStyles.dark
  const sizing =
    size === 'lg'
      ? 'pl-7 pr-2 py-2 text-[0.74rem]'
      : 'pl-6 pr-1.5 py-1.5 text-[0.7rem]'
  const iconSize = size === 'lg' ? 'h-11 w-11' : 'h-9 w-9'

  const body = (
    <span
      className={[
        'group relative inline-flex items-center gap-3 sm:gap-4',
        'rounded-full',
        'tracking-[0.28em] uppercase font-medium',
        'transition-all duration-[700ms] ease-[cubic-bezier(0.32,0.72,0,1)]',
        'active:scale-[0.98]',
        'will-change-transform',
        sizing,
        styles.shell,
        className,
      ].join(' ')}
    >
      <span className="relative">{children}</span>
      <span
        aria-hidden
        className={[
          'flex items-center justify-center rounded-full',
          'transition-all duration-[700ms] ease-[cubic-bezier(0.32,0.72,0,1)]',
          'group-hover:translate-x-1 group-hover:-translate-y-px group-hover:scale-105',
          iconSize,
          styles.icon,
        ].join(' ')}
      >
        <span className="text-base leading-none">{icon}</span>
      </span>
    </span>
  )

  if (to) {
    return (
      <Link
        ref={ref}
        to={to}
        className="inline-flex w-full sm:w-auto"
        {...rest}
      >
        {body}
      </Link>
    )
  }
  if (href) {
    return (
      <a ref={ref} href={href} className="inline-flex w-full sm:w-auto" {...rest}>
        {body}
      </a>
    )
  }
  return (
    <button
      ref={ref}
      type="button"
      className="inline-flex w-full sm:w-auto bg-transparent border-0 p-0"
      {...rest}
    >
      {body}
    </button>
  )
})

export default NestedCTA
