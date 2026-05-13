import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { services, process } from '../data/studio'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import Picture from '../components/Picture'
import PillBadge from '../components/PillBadge'
import NestedCTA from '../components/NestedCTA'

const SERVICES_HERO = '/img/Buildings/juan-verdaguer-aguerrebehere-mcSZ1pNmUNU-unsplash.jpg'

const reasons = [
  {
    num: '01',
    title: 'Led by a principal',
    body: 'Every commission is led from sketch to handover by a named principal. The same person you meet in the first conversation is the one on site at completion.',
  },
  {
    num: '02',
    title: 'A small, slow studio',
    body: 'We accept fewer than ten new commissions each year. We have refused good projects in order to do the right number of projects, properly.',
  },
  {
    num: '03',
    title: 'Drawn by hand',
    body: 'Every concept begins on paper. We move to drawing software only once the spatial idea is resolved. The building has to work as a sketch first.',
  },
  {
    num: '04',
    title: 'Built with patience',
    body: 'We are present on site every week of construction, sample mock-ups in full scale, and never compromise the spatial intent under schedule pressure.',
  },
]

export default function Services() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <div className="relative bg-bg-primary">
      {/* HERO */}
      <section className="relative pt-28 sm:pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-32 h-[560px] w-[560px] rounded-full blur-3xl opacity-50 animate-orb-drift"
          style={{
            background: 'radial-gradient(closest-side, rgba(194,162,124,0.30), transparent 70%)',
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
                <PillBadge tone="accent">004 · Practice</PillBadge>
                <span className="hidden sm:inline-flex items-center gap-3 text-eyebrow-sm uppercase text-text-faint">
                  <span className="h-px w-8 bg-line" />
                  <span>Six disciplines</span>
                </span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.1, ease: easeCinema, delay: 0.5 }}
                className="font-display fr-display text-ink text-[clamp(2.6rem,7.5vw,6.5rem)] leading-[0.94] tracking-[-0.022em] text-balance"
              >
                A full architectural <span className="italic font-light text-ink/70">practice, held small.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85, duration: 0.9, ease: easeCinema }}
                className="mt-7 max-w-2xl text-text-muted leading-relaxed text-base sm:text-lg"
              >
                Six disciplines, one continuous studio. From a single conversation to the final detail on site, our practice is held by a small team, deliberately.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: easeCinema, delay: 0.7 }}
              className="col-span-12 lg:col-span-5 lg:col-start-8"
            >
              <div className="bezel-shell rounded-bezel-lg lg:rotate-[2deg] mx-auto max-w-md lg:max-w-none">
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
                      src={SERVICES_HERO}
                      alt="A close detail of contemporary architectural facade in winter light"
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

      {/* DISCIPLINES ACCORDION */}
      <section className="py-section">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-14 items-start">
            <div className="col-span-12 md:col-span-4">
              <SectionLabel index="01" label="Disciplines" className="mb-8" />
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="font-display fr-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] tracking-[-0.015em] text-balance text-ink"
              >
                Six disciplines, <span className="italic font-light text-ink/70">one method</span>.
              </motion.h2>
              <motion.p
                variants={fadeUp}
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="mt-6 text-text-muted leading-relaxed max-w-sm"
              >
                Every discipline works in lockstep with the others — drawn by the same hand, on the same drawing board.
              </motion.p>
            </div>
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-7 md:col-start-6"
            >
              <div className="bezel-shell rounded-bezel-lg">
                <div
                  className="rounded-[calc(2.25rem-0.375rem)] bg-cream divide-y divide-line"
                  style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.55)' }}
                >
                  {services.map((s, i) => {
                    const open = openIdx === i
                    return (
                      <motion.div key={s.slug} variants={fadeUp}>
                        <button
                          type="button"
                          onClick={() => setOpenIdx(open ? -1 : i)}
                          className="w-full grid grid-cols-12 items-center gap-x-4 py-5 md:py-7 min-h-[64px] text-left px-5 md:px-8 group"
                          aria-expanded={open}
                        >
                          <span className="col-span-2 md:col-span-1 font-mono text-[0.66rem] tracking-[0.28em] uppercase text-text-faint">
                            0{i + 1}
                          </span>
                          <span className={`col-span-8 md:col-span-10 font-display fr-display text-xl sm:text-2xl md:text-3xl tracking-[-0.008em] leading-tight transition-colors duration-500 ${open ? 'text-accent-deep' : 'text-ink group-hover:text-accent-deep'}`}>
                            {s.title}
                          </span>
                          <span className={`col-span-2 md:col-span-1 justify-self-end flex h-11 w-11 items-center justify-center rounded-full transition-all duration-700 ease-spring ${open ? 'rotate-45 bg-accent text-cream' : 'bg-ink/[0.05] text-ink/60 group-hover:bg-ink group-hover:text-cream'}`}>
                            <span className="text-lg leading-none">+</span>
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {open && (
                            <motion.div
                              key="panel"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.5, ease: easeCinema }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-12 gap-x-6 pb-8 px-6 md:px-8">
                                <div className="col-span-12 md:col-span-10 md:col-start-2">
                                  <p className="text-ink text-lg leading-relaxed mb-3">
                                    {s.summary}
                                  </p>
                                  <p className="text-text-muted leading-relaxed">{s.detail}</p>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROCESS — Z-axis cascade with rotational variance */}
      <section className="bg-bg-secondary py-section relative overflow-hidden">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-16 md:mb-20 items-end">
            <div className="col-span-12 md:col-span-7">
              <SectionLabel index="02" label="Our Process" className="mb-7" />
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="font-display fr-display text-[clamp(2.4rem,5.5vw,4.75rem)] leading-[0.98] tracking-[-0.018em] text-balance text-ink"
              >
                Six steps, drawn <span className="italic font-light text-ink/70">slowly</span>.
              </motion.h2>
            </div>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-4 md:col-start-9 text-text-muted leading-relaxed max-w-sm md:text-right"
            >
              From the first conversation to a year after handover. Every project follows the same patient rhythm.
            </motion.p>
          </div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-12 gap-x-6 gap-y-10 md:gap-y-12"
          >
            {process.map((p, i) => {
              const layout = processLayout(i)
              return (
                <motion.li
                  key={p.step}
                  variants={fadeUp}
                  className={`${layout.col} ${layout.start} ${layout.offset}`}
                >
                  <div className={`bezel-shell rounded-bezel-md ${layout.rotate}`}>
                    <div
                      className="rounded-[calc(1.75rem-0.375rem)] bg-cream px-6 py-7 md:px-7 md:py-9"
                      style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.55)' }}
                    >
                      <div className="flex items-baseline gap-4 mb-5">
                        <span className="font-display fr-display text-4xl md:text-6xl text-accent leading-none tracking-[-0.012em]">
                          {p.step}
                        </span>
                        <span className="font-mono text-[0.62rem] tracking-[0.32em] uppercase text-text-faint">
                          Step
                        </span>
                      </div>
                      <h3 className="font-display fr-display text-xl md:text-2xl text-ink mb-3 leading-tight tracking-[-0.005em]">
                        {p.title}
                      </h3>
                      <p className="text-text-muted leading-relaxed text-sm md:text-base">{p.body}</p>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </motion.ol>
        </div>
      </section>

      {/* WHY US — vertical editorial stack with massive numerals */}
      <section className="py-section">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-16 md:mb-20 items-end">
            <SectionLabel index="03" label="Why SAH" className="col-span-12 md:col-span-3" />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-8 md:col-start-5 font-display fr-display text-[clamp(2.4rem,5.5vw,4.75rem)] leading-[0.98] tracking-[-0.018em] text-balance text-ink"
            >
              The way we work, <span className="italic font-light text-ink/70">not just what we build</span>.
            </motion.h2>
          </div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="border-t border-line"
          >
            {reasons.map((r) => (
              <motion.li
                key={r.num}
                variants={fadeUp}
                className="grid grid-cols-12 items-baseline gap-x-6 gap-y-4 py-10 md:py-14 border-b border-line group"
              >
                <span className="col-span-3 md:col-span-2 font-display fr-display text-[clamp(3.5rem,8vw,7rem)] leading-[0.85] tracking-[-0.025em] text-accent group-hover:text-ink transition-colors duration-700">
                  {r.num}
                </span>
                <h3 className="col-span-9 md:col-span-5 self-end font-display fr-display text-2xl md:text-4xl text-ink leading-[1.04] tracking-[-0.012em]">
                  {r.title}
                </h3>
                <p className="col-span-12 md:col-span-4 md:col-start-9 self-end text-text-muted leading-relaxed max-w-md">
                  {r.body}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* CTA — dark sculptural block */}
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
              Have a project in <span className="italic font-light text-cream/85">mind</span>?
            </motion.h2>
            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-4 md:flex md:justify-end"
            >
              <NestedCTA to="/contact" tone="light" size="lg">
                Tell us about it
              </NestedCTA>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

function processLayout(i) {
  // 6-step cascade: alternating spans/offsets so the timeline reads as a
  // sculptural sequence rather than a 2x3 spec grid.
  const layouts = [
    { col: 'col-span-12 md:col-span-7', start: '', offset: '', rotate: '' },
    { col: 'col-span-12 md:col-span-5', start: 'md:col-start-8', offset: 'md:mt-12', rotate: 'md:rotate-[1deg]' },
    { col: 'col-span-12 md:col-span-5', start: 'md:col-start-2', offset: '', rotate: 'md:-rotate-[1deg]' },
    { col: 'col-span-12 md:col-span-6', start: 'md:col-start-7', offset: 'md:-mt-8', rotate: '' },
    { col: 'col-span-12 md:col-span-6', start: '', offset: 'md:mt-4', rotate: 'md:rotate-[0.5deg]' },
    { col: 'col-span-12 md:col-span-5', start: 'md:col-start-8', offset: 'md:-mt-4', rotate: 'md:-rotate-[0.5deg]' },
  ]
  return layouts[i] || layouts[0]
}
