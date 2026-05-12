import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { studio } from '../data/studio'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import Picture from '../components/Picture'
import FilmGrain from '../components/FilmGrain'

const ABOUT_HERO = '/img/Interior/li-yang-a8iCZvtrHpQ-unsplash.jpg'

export default function About() {
  return (
    <div className="relative bg-[#FDFBF7]">
      <FilmGrain />
      {/* Hero */}
      <section className="relative min-h-[70dvh] md:min-h-[80dvh] w-full overflow-hidden bg-[#FDFBF7]">
        <motion.div
          className="absolute inset-0 h-full w-full"
          initial={{ scale: 1.08, opacity: 0.95 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: easeCinema }}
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
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDFBF7]/55 via-[#FDFBF7]/80 to-[#FDFBF7]" />
        <div className="relative z-10 flex min-h-[70dvh] md:min-h-[80dvh] flex-col justify-end px-6 pb-16 md:px-12 md:pb-28">
          <div className="container-editorial">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: easeCinema }}
              className="inline-flex items-center gap-3 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium bg-white/70 text-[#6B5C3A] ring-1 ring-[#E6E1D6] mb-8"
            >
              003 · The Studio
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: easeCinema, delay: 0.5 }}
              className="font-serif text-[#2B2113] text-balance text-[clamp(2.7rem,7vw,6.2rem)] leading-[0.98] max-w-5xl"
              style={{ fontFamily: 'Clash Display, Geist, serif' }}
            >
              Creating timeless spaces <span className="italic font-light">through thoughtful design.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easeCinema, delay: 0.85 }}
              className="mt-6 max-w-2xl text-[#6B5C3A] text-lg md:text-xl leading-relaxed"
            >
              We work in a slow, rigorous tempo, shaping architecture that holds light, memory and use with equal precision.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Studio story — compressed prelude to the longer Founder + Principles chapters below */}
      <section className="py-24 md:py-36">
        <div className="container-editorial grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 md:col-span-4">
            <SectionLabel index="01" label="Our Story" className="mb-7" />
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="font-serif text-2xl md:text-3xl leading-snug text-balance text-[#2B2113]"
              style={{ fontFamily: 'Clash Display, Geist, serif' }}
            >
              A small Scandinavian practice, founded in <span className="italic font-light">{studio.founded}</span>.
            </motion.p>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6 space-y-6 text-lg leading-relaxed text-[#2B2113]">
            {studio.story.map((para, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className={i === 0 ? 'text-[#2B2113]' : 'text-[#7B6B53]'}
              >
                {para}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="bg-[#F6F3ED] py-24 md:py-36">
        <div className="container-editorial grid grid-cols-12 gap-x-8 gap-y-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-5"
          >
            <div className="relative p-2 rounded-[2rem] bg-[#FDFBF7] ring-1 ring-[#E6E1D6] shadow-[0_10px_36px_-14px_rgba(120,100,70,0.18)]">
              <div
                className="relative overflow-hidden rounded-[calc(2rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)]"
                style={{ aspectRatio: '4 / 5' }}
              >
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
            </div>
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C2A27C]" />
              <p className="text-eyebrow uppercase">
                <span className="text-[#2B2113]">{studio.founder.name}</span>
                <span className="px-2 text-text-faint">·</span>
                <span className="text-[#7B6B53] normal-case tracking-normal text-sm">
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
              className="font-serif text-display-md leading-[1.06] text-balance text-[#2B2113]"
              style={{ fontFamily: 'Clash Display, Geist, serif' }}
            >
              <span className="text-[#C2A27C] italic font-light">“</span>
              {studio.founderQuote}
              <span className="text-[#C2A27C] italic font-light">”</span>
            </motion.blockquote>
            <motion.p
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-8 text-[#7B6B53] leading-relaxed max-w-md"
            >
              {studio.founder.bio}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Principles — asymmetric editorial. The first principle anchors the section
          like a thesis; the remaining three offset around it in varied spans. */}
      <section className="py-24 md:py-36">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-8 gap-y-10 mb-14">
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
              className="col-span-12 md:col-span-8 md:col-start-5 font-serif text-display-md leading-[1.06] text-balance text-[#2B2113]"
              style={{ fontFamily: 'Clash Display, Geist, serif' }}
            >
              Four ideas <span className="italic font-light">we return to</span>.
            </motion.h2>
          </div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-12 gap-x-8 gap-y-16 md:gap-y-22"
          >
            {studio.principles.map((p, i) => {
              const composition = principleComposition(i)
              return (
                <motion.li
                  key={p.title}
                  variants={fadeUp}
                  className={`${composition.col} ${composition.start}`}
                >
                  <div className="p-2 rounded-[2rem] bg-[#F6F3ED] ring-1 ring-[#E6E1D6] shadow-[0_10px_36px_-14px_rgba(120,100,70,0.14)]">
                    <div className="rounded-[calc(2rem-0.375rem)] bg-white px-6 py-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.55)]">
                      <div className="flex items-baseline gap-4 mb-5">
                        <span className={`font-serif text-[#C2A27C] leading-none ${composition.numSize}`}>
                          0{i + 1}
                        </span>
                        <span className="h-px flex-1 bg-[#E6E1D6] self-center" />
                      </div>
                      <h3 className={`font-serif text-[#2B2113] mb-4 leading-[1.1] ${composition.titleSize}`}>
                        {p.title}
                      </h3>
                      <p className={`text-[#7B6B53] leading-relaxed ${composition.bodySize}`}>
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

      {/* Team — varied aspect ratios + staggered vertical offsets to break
          the four-identical-portrait template. Vertical-tall portraits feel
          gallery-hung rather than spec-grid. */}
      <section className="bg-[#F6F3ED] py-24 md:py-36">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-8 gap-y-10 mb-14">
            <div className="col-span-12 md:col-span-7">
              <SectionLabel index="04" label="The Team" className="mb-6" />
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="font-serif text-display-md leading-[1.06] text-balance text-[#2B2113]"
                style={{ fontFamily: 'Clash Display, Geist, serif' }}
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
              <p className="text-[#7B6B53] leading-relaxed max-w-sm">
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
                  <div className="p-2 rounded-[1.75rem] bg-[#FDFBF7] ring-1 ring-[#E6E1D6] shadow-[0_10px_30px_-14px_rgba(120,100,70,0.14)] mb-5">
                    <div
                      className="overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-white"
                      style={{ aspectRatio: layout.aspect }}
                    >
                      <Picture
                        src={m.image}
                        alt={m.name}
                        disableWebp={m.image.includes('/img/person')}
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className="h-full w-full object-cover grayscale-[15%] hover:grayscale-0 transition-[filter] duration-700"
                        pictureClassName="block h-full w-full"
                      />
                    </div>
                  </div>
                  <figcaption>
                    <div className="flex items-baseline justify-between gap-3 mb-1">
                      <h3 className="font-serif text-xl text-[#2B2113] leading-tight" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
                        {m.name}
                      </h3>
                      <span className="font-mono text-[0.62rem] tracking-[0.28em] uppercase text-[#CBBDA5]">
                        0{i + 1}
                      </span>
                    </div>
                    <p className="text-eyebrow uppercase text-[#C2A27C] mb-3">{m.role}</p>
                    <p className="text-[#7B6B53] text-sm leading-relaxed">{m.bio}</p>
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
      <section className="py-24 md:py-36">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-8 gap-y-10 mb-14">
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
              className="col-span-12 md:col-span-7 md:col-start-5 font-serif text-2xl md:text-3xl leading-snug text-balance text-[#2B2113]"
              style={{ fontFamily: 'Clash Display, Geist, serif' }}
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
                } border-b border-[#E6E1D6]`}
              >
                <div className="col-span-12 md:col-span-3">
                  <p className="font-serif text-[clamp(3rem,6vw,5rem)] leading-none tracking-tight text-[#2B2113]" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
                    {group.year}
                  </p>
                  <p className="mt-2 font-mono text-[0.62rem] tracking-[0.32em] uppercase text-[#A89C87]">
                    {group.items.length} mention{group.items.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <ul className="col-span-12 md:col-span-8 md:col-start-5 divide-y divide-[#E6E1D6]">
                  {group.items.map((r) => (
                    <li
                      key={r.name}
                      className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6 py-3 first:pt-0 last:pb-0"
                    >
                      <span className="font-serif text-lg md:text-xl text-[#2B2113]" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
                        {r.name}
                      </span>
                      <span className="text-eyebrow uppercase text-[#A89C87]">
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
      <section className="bg-[#F6F3ED] py-24 md:py-36">
        <div className="container-editorial text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="font-serif text-display-lg leading-[1.04] text-balance max-w-3xl mx-auto text-[#2B2113]"
            style={{ fontFamily: 'Clash Display, Geist, serif' }}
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
