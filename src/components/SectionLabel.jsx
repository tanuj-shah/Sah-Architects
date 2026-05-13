import Reveal from './Reveal'

export default function SectionLabel({ index, label, className = '', light = false }) {
  return (
    <Reveal className={`flex items-center gap-4 ${className}`}>
      <span
        className={`font-mono text-[0.66rem] tracking-[0.32em] uppercase ${
          light ? 'text-cream/70' : 'text-text-faint'
        }`}
      >
        {index}
      </span>
      <span className={`h-px w-10 ${light ? 'bg-cream/30' : 'bg-line'}`} />
      <span
        className={`text-eyebrow-sm uppercase font-medium ${light ? 'text-cream' : 'text-ink'}`}
      >
        {label}
      </span>
    </Reveal>
  )
}
