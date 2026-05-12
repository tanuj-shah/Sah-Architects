import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { services, process } from '../data/studio'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import Picture from '../components/Picture'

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
    <div>
      {/* Hero */}
      <section className="relative h-[78dvh] min-h-[520px] w-full overflow-hidden bg-ink">
        <motion.div
          className="absolute inset-0 h-full w-full"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: easeCinema }}
        >
          <Picture
            src={SERVICES_HERO}
            alt="A close detail of contemporary architectural facade in winter light"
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
              004 / Practice
            </motion.p>
            <h1 className="font-serif text-cream text-balance">
              {['A full architectural', 'practice, held small.'].map((line, i) => (
                <span key={i} className="block overflow-hidden text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.98]">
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
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.9, ease: easeCinema }}
              className="mt-6 max-w-xl text-cream/80 leading-relaxed"
            >
              Six disciplines, one continuous studio. From a single conversation to the final detail on site, our practice is held by a small team, deliberately.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services accordion */}
      <section className="py-section">
        <div className="container-editorial grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <SectionLabel index="01" label="Disciplines" className="mb-7" />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="font-serif text-display-md leading-[1.06] text-balance"
            >
              Six disciplines, <span className="italic font-light">one method</span>.
            </motion.h2>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-7 md:col-start-6 divide-y divide-line/70 border-y border-line/70"
          >
            {services.map((s, i) => {
              const open = openIdx === i
              return (
                <motion.div key={s.slug} variants={fadeUp}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(open ? -1 : i)}
                    className="w-full grid grid-cols-12 items-center py-6 text-left"
                    aria-expanded={open}
                  >
                    <span className="col-span-2 md:col-span-1 font-mono text-xs tracking-[0.28em] text-text-muted">
                      0{i + 1}
                    </span>
                    <span className={`col-span-9 md:col-span-10 font-serif text-2xl md:text-3xl transition-colors duration-400 ${open ? 'text-accent' : 'text-ink'}`}>
                      {s.title}
                    </span>
                    <span className={`col-span-1 justify-self-end transition-transform duration-500 ease-cinema ${open ? 'rotate-45 text-accent' : 'text-text-muted'}`}>
                      +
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
                        <div className="grid grid-cols-12 gap-x-6 pb-7 md:pb-8">
                          <div className="col-span-12 md:col-span-10 md:col-start-2">
                            <p className="text-text-primary text-lg leading-relaxed mb-3">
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
          </motion.div>
        </div>
      </section>

      {/* Process timeline */}
      <section className="bg-bg-secondary py-section">
        <div className="container-editorial">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
            <div>
              <SectionLabel index="02" label="Our Process" className="mb-6" />
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="font-serif text-display-md leading-[1.06] text-balance max-w-2xl"
              >
                Six steps, drawn <span className="italic font-light">slowly</span>.
              </motion.h2>
            </div>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="text-text-muted max-w-sm"
            >
              From the first conversation to a year after handover. Every project follows the same patient rhythm.
            </motion.p>
          </div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-10"
          >
            {process.map((p) => (
              <motion.li
                key={p.step}
                variants={fadeUp}
                className="border-t border-line/70 pt-6"
              >
                <div className="flex items-baseline gap-4 mb-5">
                  <span className="font-serif text-5xl md:text-6xl text-accent leading-none">
                    {p.step}
                  </span>
                  <span className="font-mono text-[0.62rem] tracking-[0.32em] uppercase text-text-muted">
                    Step
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-ink mb-3">{p.title}</h3>
                <p className="text-text-muted leading-relaxed">{p.body}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* Why us — vertical editorial stack. Each reason is a row with a
          colossal numeral, a serif title and body text indented to the right.
          Replaces the 2x2 identical panel grid. */}
      <section className="py-section">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-16 md:mb-20">
            <SectionLabel
              index="03"
              label="Why SAH"
              className="col-span-12 md:col-span-3"
            />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-8 md:col-start-5 font-serif text-display-md leading-[1.06] text-balance"
            >
              The way we work, <span className="italic font-light">not just what we build</span>.
            </motion.h2>
          </div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col"
          >
            {reasons.map((r, i) => (
              <motion.li
                key={r.num}
                variants={fadeUp}
                className={`grid grid-cols-12 gap-x-6 gap-y-5 py-10 md:py-14 border-b border-line/70 ${
                  i === 0 ? 'border-t' : ''
                }`}
              >
                <span className="col-span-3 md:col-span-2 font-serif text-[clamp(3rem,7vw,6rem)] leading-[0.85] text-accent">
                  {r.num}
                </span>
                <h3 className="col-span-9 md:col-span-5 self-end font-serif text-2xl md:text-4xl text-ink leading-tight">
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

      {/* CTA */}
      <section className="bg-ink text-cream py-section">
        <div className="container-editorial flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="font-serif text-display-lg leading-[1.02] text-balance max-w-3xl"
          >
            Have a project in <span className="italic font-light">mind</span>?
          </motion.h2>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <Link to="/contact" className="btn bg-bg-primary text-ink hover:bg-accent hover:text-cream">
              Tell us about it <span aria-hidden>→</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
