/**
 * Microscopic pill-shaped badge. Sits above H1/H2s as an editorial eyebrow.
 *
 * Tones:
 *  - light: cream-tinted on dark backgrounds (hero overlays)
 *  - dark : ink-tinted on light backgrounds (default editorial)
 *  - accent: champagne tobacco accent on cream
 */

export default function PillBadge({
  children,
  tone = 'dark',
  dot = true,
  className = '',
}) {
  const toned =
    tone === 'light'
      ? 'border-cream/25 bg-cream/10 text-cream/90'
      : tone === 'accent'
        ? 'border-accent/35 bg-accent/10 text-accent-deep'
        : 'border-line/80 bg-cream/70 text-ink-soft'

  return (
    <span
      className={[
        'inline-flex items-center gap-2 rounded-full border backdrop-blur-sm',
        'px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.28em]',
        'transition-colors duration-500 ease-spring',
        toned,
        className,
      ].join(' ')}
    >
      {dot && (
        <span
          aria-hidden
          className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
        />
      )}
      <span>{children}</span>
    </span>
  )
}
