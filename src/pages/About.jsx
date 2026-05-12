import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { studio } from '../data/studio'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import Picture from '../components/Picture'

const ABOUT_HERO = '/img/Interior/li-yang-a8iCZvtrHpQ-unsplash.jpg'

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[80dvh] min-h-[560px] w-full overflow-hidden bg-ink">
        <motion.div
          className="absolute inset-0 h-full w-full"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: easeCinema }}
        >
          <Picture
            src={ABOUT_HERO}
            alt="Soft daylight in a Scandinavian studio interior"
            sizes="100vw"
            eager
            className="h-full w-full object-cover"
            pictureClassName="block h-full w-full"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/30 via-ink-deep/15 to-ink-deep/55" />
        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-16 md:px-12 md:pb-24">
          <div className="container-editorial">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: easeCinema }}
              className="font-mono text-[0.7rem] tracking-[0.32em] uppercase text-cream/75 mb-6"
            >
              003 / The Studio
            </motion.p>
            <h1 className="font-serif text-cream text-balance">
              {['Creating timeless spaces', 'through thoughtful design.'].map((line, i) => (
                <span key={i} className="block overflow-hidden text-[clamp(2.5rem,7vw,6rem)] leading-[0.98]">
                  <motion.span
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1, ease: easeCinema, delay: 0.5 + i * 0.1 }}
                    className="block"
                  >
                    {i === 1 ? <span className="italic font-light">{line}</span> : line}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>
        </div>
      </section>

      {/* Studio story — compressed prelude to the longer Founder + Principles chapters below */}
      <section className="py-section-sm md:py-section">
        <div className="container-editorial grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <SectionLabel index="01" label="Our Story" className="mb-7" />
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="font-serif text-2xl md:text-3xl leading-snug text-balance"
            >
              A small Scandinavian practice, founded in <span className="italic font-light">{studio.founded}</span>.
            </motion.p>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6 space-y-6 text-lg leading-relaxed text-text-primary">
            {studio.story.map((para, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className={i === 0 ? 'text-text-primary' : 'text-text-muted'}
              >
                {para}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="bg-bg-secondary py-section">
        <div className="container-editorial grid grid-cols-12 gap-x-6 gap-y-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-5"
          >
            <div className="overflow-hidden bg-bg-tertiary" style={{ aspectRatio: '4 / 5' }}>
              <motion.div
                className="h-full w-full"
                initial={{ scale: 1.06 }}
                whileInView={{ scale: 1 }}
                viewport={viewportOnce}
                transition={{ duration: 1.6, ease: easeCinema }}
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
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />
              <p className="text-eyebrow uppercase">
                <span className="text-ink">{studio.founder.name}</span>
                <span className="px-2 text-text-faint">·</span>
                <span className="text-text-muted normal-case tracking-normal text-sm">
                  {studio.founder.role}
                </span>
              </p>
            </div>
          </motion.div>

          <div className="col-span-12 md:col-span-6 md:col-start-7 flex flex-col justify-center">
            <SectionLabel index="02" label="Founder" className="mb-7" />
            <motion.blockquote
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="font-serif text-display-md leading-[1.06] text-balance"
            >
              <span className="text-accent italic font-light">“</span>
              {studio.founderQuote}
              <span className="text-accent italic font-light">”</span>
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
      </section>

      {/* Principles — asymmetric editorial. The first principle anchors the section
          like a thesis; the remaining three offset around it in varied spans. */}
      <section className="py-section">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-14">
            <SectionLabel
              index="03"
              label="Principles"
              className="col-span-12 md:col-span-3"
            />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-8 md:col-start-5 font-serif text-display-md leading-[1.06] text-balance"
            >
              Four ideas <span className="italic font-light">we return to</span>.
            </motion.h2>
          </div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-12 gap-x-6 gap-y-14 md:gap-y-20"
          >
            {studio.principles.map((p, i) => {
              const composition = principleComposition(i)
              return (
                <motion.li
                  key={p.title}
                  variants={fadeUp}
                  className={`${composition.col} ${composition.start} flex flex-col`}
                >
                  <div className="flex items-baseline gap-4 mb-5">
                    <span className={`font-serif text-accent leading-none ${composition.numSize}`}>
                      0{i + 1}
                    </span>
                    <span className="h-px flex-1 bg-line/70 self-center" />
                  </div>
                  <h3 className={`font-serif text-ink mb-4 leading-[1.1] ${composition.titleSize}`}>
                    {p.title}
                  </h3>
                  <p className={`text-text-muted leading-relaxed ${composition.bodySize}`}>
                    {p.body}
                  </p>
                </motion.li>
              )
            })}
          </motion.ol>
        </div>
      </section>

      {/* Team — varied aspect ratios + staggered vertical offsets to break
          the four-identical-portrait template. Vertical-tall portraits feel
          gallery-hung rather than spec-grid. */}
      <section className="bg-bg-secondary py-section">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-14">
            <div className="col-span-12 md:col-span-7">
              <SectionLabel index="04" label="The Team" className="mb-6" />
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="font-serif text-display-md leading-[1.06] text-balance"
              >
                A small, dedicated <span className="italic font-light">studio</span>.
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
                Twelve people at full capacity. Every commission is led by a named principal.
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
                  className={`${layout.col} ${layout.start} ${layout.topPad}`}
                >
                  <div
                    className="overflow-hidden bg-bg-tertiary mb-5"
                    style={{ aspectRatio: layout.aspect }}
                  >
                    <Picture
                      src={m.image}
                      alt={m.name}
                      sizes="(min-width: 768px) 25vw, 50vw"
                      className="h-full w-full object-cover grayscale-[15%] hover:grayscale-0 transition-[filter] duration-700"
                      pictureClassName="block h-full w-full"
                    />
                  </div>
                  <figcaption>
                    <div className="flex items-baseline justify-between gap-3 mb-1">
                      <h3 className="font-serif text-xl text-ink leading-tight">{m.name}</h3>
                      <span className="font-mono text-[0.62rem] tracking-[0.28em] uppercase text-text-faint">
                        0{i + 1}
                      </span>
                    </div>
                    <p className="text-eyebrow uppercase text-accent mb-3">{m.role}</p>
                    <p className="text-text-muted text-sm leading-relaxed">{m.bio}</p>
                  </figcaption>
                </motion.figure>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Recognition — grouped by year. Year reads as an editorial chapter heading
          (oversized serif), awards run as a column to its right with kind in mono
          caps below. Replaces the 6-identical-row template. */}
      <section className="py-section-sm md:py-section">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-14">
            <SectionLabel
              index="05"
              label="Recognition"
              className="col-span-12 md:col-span-3"
            />
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-7 md:col-start-5 font-serif text-2xl md:text-3xl leading-snug text-balance"
            >
              A handful of moments, marked by editors and peers across the last decade.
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
                className={`grid grid-cols-12 gap-x-6 gap-y-6 py-10 md:py-12 ${
                  gi === 0 ? 'border-t' : ''
                } border-b border-line/70`}
              >
                <div className="col-span-12 md:col-span-3">
                  <p className="font-serif text-[clamp(3rem,6vw,5rem)] leading-none tracking-tight text-ink">
                    {group.year}
                  </p>
                  <p className="mt-2 font-mono text-[0.62rem] tracking-[0.32em] uppercase text-text-muted">
                    {group.items.length} mention{group.items.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <ul className="col-span-12 md:col-span-8 md:col-start-5 divide-y divide-line/50">
                  {group.items.map((r) => (
                    <li
                      key={r.name}
                      className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6 py-3 first:pt-0 last:pb-0"
                    >
                      <span className="font-serif text-lg md:text-xl text-ink">{r.name}</span>
                      <span className="text-eyebrow uppercase text-text-muted">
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

      {/* Closing CTA */}
      <section className="bg-bg-secondary py-section">
        <div className="container-editorial text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="font-serif text-display-lg leading-[1.04] text-balance max-w-3xl mx-auto"
          >
            Become part of the <span className="italic font-light">next chapter</span>.
          </motion.h2>
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/projects" className="btn bg-ink text-bg-primary hover:bg-accent w-full sm:w-auto">
              View our work
            </Link>
            <Link to="/contact" className="btn btn-ghost-dark w-full sm:w-auto">
              Begin a conversation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

// Asymmetric editorial composition for the four principles. The first is the
// anchor (wide span, larger typography); the rest stagger around it at smaller
// scales and varied offsets to break the 2x2 panel grid.
function principleComposition(i) {
  switch (i) {
    case 0:
      return {
        col: 'col-span-12 md:col-span-8',
        start: '',
        numSize: 'text-5xl md:text-7xl',
        titleSize: 'text-3xl md:text-5xl',
        bodySize: 'text-lg max-w-xl',
      }
    case 1:
      return {
        col: 'col-span-12 md:col-span-4',
        start: 'md:col-start-9',
        numSize: 'text-3xl md:text-4xl',
        titleSize: 'text-xl md:text-2xl',
        bodySize: 'text-sm max-w-sm',
      }
    case 2:
      return {
        col: 'col-span-12 md:col-span-5',
        start: 'md:col-start-3',
        numSize: 'text-4xl md:text-5xl',
        titleSize: 'text-2xl md:text-3xl',
        bodySize: 'text-base max-w-md',
      }
    default:
      return {
        col: 'col-span-12 md:col-span-4',
        start: 'md:col-start-9',
        numSize: 'text-3xl md:text-4xl',
        titleSize: 'text-xl md:text-2xl',
        bodySize: 'text-sm max-w-sm',
      }
  }
}

// Stagger the four-portrait grid by aspect + vertical offset so it reads as a
// gallery hang rather than a spec sheet. Even cards drop; odd cards rise.
function teamMemberLayout(i) {
  const variants = [
    { col: 'col-span-6 md:col-span-3', start: '', aspect: '3 / 4', topPad: '' },
    { col: 'col-span-6 md:col-span-3', start: '', aspect: '4 / 5', topPad: 'md:pt-16' },
    { col: 'col-span-6 md:col-span-3', start: '', aspect: '3 / 4', topPad: 'md:pt-4' },
    { col: 'col-span-6 md:col-span-3', start: '', aspect: '4 / 5', topPad: 'md:pt-20' },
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
