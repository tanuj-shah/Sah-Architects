/**
 * Fixed-position film-grain overlay. The physical-paper feel that separates
 * editorial sites from "AI cream". GPU-cheap (no animation, no blur, no JS).
 *
 * Slightly warmer noise (brown-orange-amber matrix instead of cool blue-grey)
 * to fuse with the cream backgrounds rather than gritting against them.
 */

const NOISE_SVG = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240' viewBox='0 0 240 240'>
    <filter id='n'>
      <feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/>
      <feColorMatrix values='0 0 0 0 0.17  0 0 0 0 0.13  0 0 0 0 0.07  0 0 0 0.9 0'/>
    </filter>
    <rect width='100%' height='100%' filter='url(#n)' opacity='0.85'/>
  </svg>`
)

export default function FilmGrain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[55] mix-blend-multiply opacity-[0.045]"
      style={{
        backgroundImage: `url("data:image/svg+xml;utf8,${NOISE_SVG}")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '240px 240px',
      }}
    />
  )
}
