import Reveal from './Reveal'

export default function SectionLabel({ index, label, className = '', light = false }) {
  return (
    <Reveal className={`flex items-center gap-4 ${className}`}>
      <span
        className={`font-mono text-[0.7rem] tracking-[0.32em] uppercase ${
          light ? 'text-cream/70' : 'text-text-muted'
        }`}
      >
        {index}
      </span>
      <span className={`h-px w-10 ${light ? 'bg-cream/30' : 'bg-line'}`} />
      <span
        className={`text-eyebrow uppercase ${light ? 'text-cream' : 'text-text-primary'}`}
      >
        {label}
      </span>
    </Reveal>
  )
}
