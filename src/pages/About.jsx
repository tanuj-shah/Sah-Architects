import { motion } from 'framer-motion'
import { studio } from '../data/studio'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import Picture from '../components/Picture'
import PillBadge from '../components/PillBadge'
import NestedCTA from '../components/NestedCTA'

const ABOUT_HERO = '/img/Interior/li-yang-a8iCZvtrHpQ-unsplash.jpg'
const STORY_IMG = '/img/Interior/jason-briscoe-AQl-J19ocWE-unsplash.jpg'

export default function About() {
  return (
    <div className="relative bg-bg-primary">
      {/* HERO — editorial split with sculptural image pill on right */}
      <section className="relative pt-28 sm:pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 right-[10%] h-[480px] w-[480px] rounded-full blur-3xl opacity-50 animate-orb-drift"
          style={{
            background: 'radial-gradient(closest-side, rgba(194,162,124,0.28), transparent 70%)',
          }}
        />

        <div className="container-editorial relative">
          <div className="grid grid-cols-12 gap-x-6 gap-y-14 items-end">
            <div className="col-span-12 lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: easeCinema }}
                className="mb-7 flex flex-wrap items-center gap-4"
              >
                <PillBadge tone="accent">003 · The Studio</PillBadge>
                <span className="hidden sm:inline-flex items-center gap-3 text-eyebrow-sm uppercase text-text-faint">
                  <span className="h-px w-8 bg-line" />
                  <span>Founded {studio.founded}</span>
                </span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.1, ease: easeCinema, delay: 0.5 }}
                className="font-display fr-display text-ink text-[clamp(2.6rem,7.5vw,6.5rem)] leading-[0.94] tracking-[-0.022em] text-balance"
              >
                Creating timeless spaces <span className="italic font-light text-ink/70">through thoughtful design.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: easeCinema, delay: 0.85 }}
                className="mt-7 max-w-2xl text-text-muted text-base sm:text-lg leading-relaxed"
              >
                We work in a slow, rigorous tempo — shaping architecture that holds light, memory and use with equal precision.
              </motion.p>
            </div>

            {/* Image pill — right column */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: easeCinema, delay: 0.7 }}
              className="col-span-12 lg:col-span-5 lg:col-start-8 relative"
            >
              <div className="bezel-shell rounded-bezel-lg lg:-rotate-[1.5deg] mx-auto max-w-md lg:max-w-none">
                <div
                  className="bezel-core rounded-[calc(2.25rem-0.375rem)]"
                  style={{ aspectRatio: '4 / 5' }}
                >
                  <motion.div
                    className="absolute inset-0 h-full w-full"
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2.2, ease: easeCinema }}
                  >
                    <Picture
                      src={ABOUT_HERO}
                      alt="Soft daylight in a Scandinavian studio interior"
                      sizes="(min-width:1024px) 40vw, 90vw"
                      eager
                      className="h-full w-full object-cover"
                      pictureClassName="block h-full w-full"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STORY — editorial split with image */}
      <section className="py-section relative overflow-hidden">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-14 items-start">
            <div className="col-span-12 md:col-span-4">
              <SectionLabel index="01" label="Our Story" className="mb-8" />
              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="font-display fr-display text-[clamp(1.85rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.012em] text-balance text-ink"
              >
                A small Scandinavian practice, founded in <span className="italic font-light text-ink/70">{studio.founded}</span>.
              </motion.p>
            </div>
            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-7 md:col-start-6 space-y-6 text-base md:text-lg leading-relaxed"
            >
              {studio.story.map((para, i) => (
                <p key={i} className={i === 0 ? 'text-ink' : 'text-text-muted'}>
                  {para}
                </p>
              ))}
              {/* Inline stats strip */}
              <div className="grid grid-cols-3 gap-4 pt-6 mt-2 border-t border-line/70">
                <Stat value="12" label="Years" />
                <Stat value="42" label="Built" />
                <Stat value="≤10" label="Per year" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOUNDER — Z-axis split with floating quote card */}
      <section className="bg-bg-secondary py-section relative overflow-hidden">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-14 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-5 relative"
            >
              <div className="bezel-shell rounded-bezel-lg md:-rotate-[1.5deg]">
                <div
                  className="bezel-core rounded-[calc(2.25rem-0.375rem)]"
                  style={{ aspectRatio: '4 / 5' }}
                >
                  <motion.div
                    className="absolute inset-0 h-full w-full"
                    initial={{ scale: 1.06 }}
                    whileInView={{ scale: 1 }}
                    viewport={viewportOnce}
                    transition={{ duration: 1.8, ease: easeCinema }}
                  >
                    <Picture
                      src={studio.founder.portrait}
                      alt={`${studio.founder.name} portrait`}
                      sizes="(min-width: 768px) 40vw, 100vw"
                      className="h-full w-full object-cover grayscale-[10%]"
                      pictureClassName="block h-full w-full"
                    />
                  </motion.div>
                </div>
              </div>
              {/* Founder caption chip — flows below image on mobile, floats on md+ */}
              <div className="mt-5 md:mt-0 md:absolute md:-bottom-4 md:right-[-10%] bezel-shell rounded-bezel-sm">
                <div className="rounded-[calc(1.25rem-0.375rem)] bg-cream px-5 py-4">
                  <p className="text-eyebrow-sm uppercase text-accent-deep mb-1">Founding Principal</p>
                  <p className="font-display fr-display text-xl text-ink tracking-[-0.005em] leading-tight">
                    {studio.founder.name}
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="col-span-12 md:col-span-6 md:col-start-7 flex flex-col justify-center">
              <SectionLabel index="02" label="Founder" className="mb-7" />
              <motion.blockquote
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="font-display fr-display text-[clamp(1.9rem,4vw,3.25rem)] leading-[1.06] tracking-[-0.015em] text-balance text-ink relative"
              >
                <span aria-hidden className="absolute -left-2 md:-left-8 -top-8 text-accent/60 italic font-light text-[clamp(4rem,8vw,7rem)] leading-none">“</span>
                {studio.founderQuote}
              </motion.blockquote>
              <motion.p
                variants={fadeUp}
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="mt-8 text-text-muted leading-relaxed max-w-md"
              >
                {studio.founder.bio}
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES — asymmetric editorial. The first is the thesis (large
          double-bezel card), the others stagger around it in varied spans. */}
      <section className="py-section relative">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-16 md:mb-20 items-end">
            <SectionLabel index="03" label="Principles" className="col-span-12 md:col-span-3" />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-8 md:col-start-5 font-display fr-display text-[clamp(2.4rem,5.5vw,4.75rem)] leading-[0.98] tracking-[-0.018em] text-balance text-ink"
            >
              Four ideas <span className="italic font-light text-ink/70">we return to</span>.
            </motion.h2>
          </div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-12 gap-x-6 gap-y-12 md:gap-y-20"
          >
            {studio.principles.map((p, i) => {
              const c = principleComposition(i)
              return (
                <motion.li
                  key={p.title}
                  variants={fadeUp}
                  className={`${c.col} ${c.start} ${c.offset}`}
                >
                  <div className="bezel-shell rounded-bezel-lg">
                    <div
                      className="rounded-[calc(2.25rem-0.375rem)] bg-cream px-7 py-9"
                      style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.55)' }}
                    >
                      <div className="flex items-baseline gap-4 mb-6">
                        <span className={`font-display fr-display text-accent leading-none tracking-[-0.012em] ${c.numSize}`}>
                          0{i + 1}
                        </span>
                        <span className="h-px flex-1 bg-line" />
                        <span className="font-mono text-[0.62rem] tracking-[0.28em] uppercase text-text-faint">
                          Principle
                        </span>
                      </div>
                      <h3 className={`font-display fr-display text-ink mb-4 leading-[1.04] tracking-[-0.012em] ${c.titleSize}`}>
                        {p.title}
                      </h3>
                      <p className={`text-text-muted leading-relaxed ${c.bodySize}`}>
                        {p.body}
                      </p>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </motion.ol>
        </div>
      </section>

      {/* TEAM — varied aspect ratios + staggered vertical offsets */}
      <section className="bg-bg-secondary py-section">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-16 md:mb-20 items-end">
            <div className="col-span-12 md:col-span-7">
              <SectionLabel index="04" label="The Team" className="mb-7" />
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="font-display fr-display text-[clamp(2.4rem,5.5vw,4.75rem)] leading-[0.98] tracking-[-0.018em] text-balance text-ink"
              >
                A small, dedicated <span className="italic font-light text-ink/70">studio</span>.
              </motion.h2>
            </div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-4 md:col-start-9 flex md:items-end"
            >
              <p className="text-text-muted leading-relaxed max-w-sm">
                Twelve people at full capacity. Every commission is led by a named principal — never delegated to a junior.
              </p>
            </motion.div>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-12 gap-x-6 gap-y-14"
          >
            {studio.team.map((m, i) => {
              const layout = teamMemberLayout(i)
              return (
                <motion.figure
                  key={m.name}
                  variants={fadeUp}
                  className={`${layout.col} ${layout.topPad} group`}
                >
                  <div className="bezel-shell rounded-bezel-md mb-5">
                    <div
                      className="bezel-core rounded-[calc(1.75rem-0.375rem)]"
                      style={{ aspectRatio: layout.aspect }}
                    >
                      <Picture
                        src={m.image}
                        alt={m.name}
                        disableWebp={m.image.includes('/img/person')}
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className="h-full w-full object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-700"
                        pictureClassName="block h-full w-full"
                      />
                    </div>
                  </div>
                  <figcaption>
                    <div className="flex items-baseline justify-between gap-3 mb-1">
                      <h3 className="font-display fr-display text-xl md:text-2xl text-ink leading-tight tracking-[-0.005em]">
                        {m.name}
                      </h3>
                      <span className="font-mono text-[0.62rem] tracking-[0.28em] uppercase text-text-faint">
                        0{i + 1}
                      </span>
                    </div>
                    <p className="text-eyebrow-sm uppercase text-accent-deep mb-3">{m.role}</p>
                    <p className="text-text-muted text-sm leading-relaxed">{m.bio}</p>
                  </figcaption>
                </motion.figure>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* RECOGNITION — grouped by year */}
      <section className="py-section">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-14 md:mb-20 items-end">
            <SectionLabel index="05" label="Recognition" className="col-span-12 md:col-span-3" />
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-7 md:col-start-5 font-display fr-display text-[clamp(1.85rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.012em] text-balance text-ink"
            >
              A handful of moments, marked by editors and peers across the <span className="italic font-light text-ink/70">last decade</span>.
            </motion.p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col"
          >
            {groupByYear(studio.recognition).map((group, gi) => (
              <motion.div
                key={group.year}
                variants={fadeUp}
                className={`grid grid-cols-12 gap-x-6 gap-y-8 py-10 md:py-12 ${
                  gi === 0 ? 'border-t' : ''
                } border-b border-line`}
              >
                <div className="col-span-12 md:col-span-3">
                  <p className="font-display fr-display text-[clamp(3.5rem,8vw,6.5rem)] leading-[0.9] tracking-[-0.022em] text-ink">
                    {group.year}
                  </p>
                  <p className="mt-2 font-mono text-[0.62rem] tracking-[0.32em] uppercase text-text-faint">
                    {group.items.length} mention{group.items.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <ul className="col-span-12 md:col-span-8 md:col-start-5">
                  {group.items.map((r, i) => (
                    <li
                      key={r.name}
                      className={`flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6 py-4 ${i === 0 ? '' : 'border-t border-line-soft'}`}
                    >
                      <span className="font-display fr-display text-lg md:text-2xl text-ink tracking-[-0.005em]">
                        {r.name}
                      </span>
                      <span className="text-eyebrow-sm uppercase text-text-faint">
                        {r.kind}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CLOSING CTA — dark sculpted block */}
      <section className="bg-ink-deep text-cream py-section">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 items-end">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-8 font-display fr-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.02em] text-balance"
            >
              Become part of the <span className="italic font-light text-cream/85">next chapter</span>.
            </motion.h2>
            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3 sm:gap-4 md:items-end"
            >
              <NestedCTA to="/projects" tone="light" size="lg">
                View our work
              </NestedCTA>
              <NestedCTA to="/contact" tone="ghost-light" size="lg" icon="✶">
                Begin a conversation
              </NestedCTA>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="font-display fr-display text-3xl md:text-4xl text-ink leading-none tracking-[-0.012em]">
        {value}
      </p>
      <p className="mt-1 text-eyebrow-sm uppercase text-text-faint">{label}</p>
    </div>
  )
}

function principleComposition(i) {
  switch (i) {
    case 0:
      return {
        col: 'col-span-12 md:col-span-8',
        start: '',
        offset: '',
        numSize: 'text-5xl md:text-7xl',
        titleSize: 'text-3xl md:text-5xl',
        bodySize: 'text-lg max-w-xl',
      }
    case 1:
      return {
        col: 'col-span-12 md:col-span-4',
        start: 'md:col-start-9',
        offset: 'md:mt-16',
        numSize: 'text-3xl md:text-4xl',
        titleSize: 'text-xl md:text-2xl',
        bodySize: 'text-sm max-w-sm',
      }
    case 2:
      return {
        col: 'col-span-12 md:col-span-5',
        start: 'md:col-start-3',
        offset: '',
        numSize: 'text-4xl md:text-5xl',
        titleSize: 'text-2xl md:text-3xl',
        bodySize: 'text-base max-w-md',
      }
    default:
      return {
        col: 'col-span-12 md:col-span-4',
        start: 'md:col-start-9',
        offset: 'md:-mt-8',
        numSize: 'text-3xl md:text-4xl',
        titleSize: 'text-xl md:text-2xl',
        bodySize: 'text-sm max-w-sm',
      }
  }
}

function teamMemberLayout(i) {
  const variants = [
    { col: 'col-span-6 md:col-span-3', aspect: '3 / 4', topPad: '' },
    { col: 'col-span-6 md:col-span-3', aspect: '4 / 5', topPad: 'md:pt-16' },
    { col: 'col-span-6 md:col-span-3', aspect: '3 / 4', topPad: 'md:pt-4' },
    { col: 'col-span-6 md:col-span-3', aspect: '4 / 5', topPad: 'md:pt-20' },
  ]
  return variants[i % variants.length]
}

function groupByYear(items) {
  const map = new Map()
  for (const item of items) {
    if (!map.has(item.year)) map.set(item.year, [])
    map.get(item.year).push(item)
  }
  return Array.from(map.entries())
    .map(([year, items]) => ({ year, items }))
    .sort((a, b) => Number(b.year) - Number(a.year))
}
