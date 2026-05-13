import { forwardRef } from 'react'
import { Link } from 'react-router-dom'

/**
 * Nested CTA with the "Button-in-Button" trailing icon pattern.
 *
 * The trailing icon lives inside its own circular wrapper, flush with the
 * right inner padding. Magnetic hover: shell scales down on :active, inner
 * disc shifts diagonally and grows on :hover. GPU-safe (transform + opacity).
 */

const toneStyles = {
  dark: {
    shell: 'bg-ink text-cream hover:bg-accent',
    icon: 'bg-cream/15 text-cream group-hover:bg-cream group-hover:text-ink',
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
    shell: 'border border-ink/30 text-ink hover:bg-ink hover:text-cream',
    icon: 'bg-ink/10 text-ink group-hover:bg-cream group-hover:text-ink',
  },
  accent: {
    shell: 'bg-accent text-cream hover:bg-ink',
    icon: 'bg-cream/20 text-cream group-hover:bg-cream group-hover:text-ink',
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
  // Both sizes meet the 44–48px mobile tap minimum (DESIGN.md).
  // Large = 52px, medium = 48px.
  const sizing =
    size === 'lg'
      ? 'pl-7 pr-2 py-2 text-[0.74rem] min-h-[52px]'
      : 'pl-6 pr-2 py-1.5 text-[0.7rem] min-h-[48px]'
  const iconSize = size === 'lg' ? 'h-11 w-11' : 'h-10 w-10'

  const body = (
    <span
      className={[
        'group relative inline-flex items-center gap-3 sm:gap-4',
        'rounded-full',
        'tracking-[0.28em] uppercase font-medium',
        'transition-all duration-700 ease-spring',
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
          'transition-all duration-700 ease-spring',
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
