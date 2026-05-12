export default function Marquee({ items, className = '' }) {
  const loop = [...items, ...items]
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee gap-12 will-change-transform">
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-12 font-serif italic text-3xl md:text-5xl text-text-primary/70 whitespace-nowrap"
          >
            {item}
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  )
}
