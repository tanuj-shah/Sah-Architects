/**
 * Fixed-position film-grain overlay. Used for the Editorial Luxury archetype
 * to add the physical-paper feel that separates editorial sites from "AI cream".
 *
 * Implementation:
 *  - Pure SVG fractal noise data URI, no extra HTTP request.
 *  - Position fixed, inset 0, pointer-events-none, opacity ~3% — invisible
 *    in isolation, hugely consequential cumulatively.
 *  - Z-index sits ABOVE all content but well below any modal/lightbox so it
 *    never blocks interaction.
 *  - mix-blend-multiply to keep it from washing out darker sections.
 */

const NOISE_SVG = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220' viewBox='0 0 220 220'>
    <filter id='n'>
      <feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/>
      <feColorMatrix values='0 0 0 0 0.12  0 0 0 0 0.16  0 0 0 0 0.22  0 0 0 0.9 0'/>
    </filter>
    <rect width='100%' height='100%' filter='url(#n)' opacity='0.85'/>
  </svg>`
)

export default function FilmGrain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[55] mix-blend-multiply opacity-[0.05]"
      style={{
        backgroundImage: `url("data:image/svg+xml;utf8,${NOISE_SVG}")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '220px 220px',
      }}
    />
  )
}
