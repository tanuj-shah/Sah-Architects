/**
 * Microscopic pill-shaped badge. Sits above H1/H2s as an editorial eyebrow.
 *
 * Tones:
 *  - light: cream-tinted on dark backgrounds (hero overlays)
 *  - dark : ink-tinted on light backgrounds (default editorial)
 *
 * Optional `dot` renders a tiny accent disc inside the pill — a quiet
 * pulse of life inside an otherwise mute tag.
 */

export default function PillBadge({
  children,
  tone = 'dark',
  dot = true,
  className = '',
}) {
  const toned =
    tone === 'light'
      ? 'border-cream/30 bg-cream/5 text-cream/85'
      : 'border-line/80 bg-bg-primary/70 text-ink-soft'
  const dotColor = tone === 'light' ? 'bg-accent' : 'bg-accent'

  return (
    <span
      className={[
        'inline-flex items-center gap-2 rounded-full border backdrop-blur-sm',
        'px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.28em]',
        'transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]',
        toned,
        className,
      ].join(' ')}
    >
      {dot && (
        <span
          aria-hidden
          className={`inline-block h-1.5 w-1.5 rounded-full ${dotColor}`}
        />
      )}
      <span>{children}</span>
    </span>
  )
}
