import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { services, process } from '../data/studio'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import Picture from '../components/Picture'
import FilmGrain from '../components/FilmGrain'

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
    <div className="relative bg-[#FDFBF7]">
      <FilmGrain />
      {/* Hero */}
      <section className="relative min-h-[70dvh] md:min-h-[78dvh] w-full overflow-hidden bg-[#FDFBF7]">
        <motion.div
          className="absolute inset-0 h-full w-full"
          initial={{ scale: 1.08, opacity: 0.95 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: easeCinema }}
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
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDFBF7]/55 via-[#FDFBF7]/80 to-[#FDFBF7]" />

        <div className="relative z-10 flex min-h-[70dvh] md:min-h-[78dvh] flex-col justify-end px-6 pb-16 md:px-12 md:pb-28">
          <div className="container-editorial">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: easeCinema }}
              className="inline-flex items-center gap-3 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium bg-white/70 text-[#6B5C3A] ring-1 ring-[#E6E1D6] mb-8"
            >
              004 · Practice
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: easeCinema, delay: 0.5 }}
              className="font-serif text-[#2B2113] text-balance text-[clamp(2.7rem,7vw,6.2rem)] leading-[0.98] max-w-5xl"
              style={{ fontFamily: 'Clash Display, Geist, serif' }}
            >
              A full architectural <span className="italic font-light">practice, held small.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.9, ease: easeCinema }}
              className="mt-6 max-w-2xl text-[#6B5C3A] leading-relaxed text-lg md:text-xl"
            >
              Six disciplines, one continuous studio. From a single conversation to the final detail on site, our practice is held by a small team, deliberately.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services accordion */}
      <section className="py-24 md:py-36">
        <div className="container-editorial grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 md:col-span-4">
            <SectionLabel index="01" label="Disciplines" className="mb-7" />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="font-serif text-display-md leading-[1.06] text-balance text-[#2B2113]"
              style={{ fontFamily: 'Clash Display, Geist, serif' }}
            >
              Six disciplines, <span className="italic font-light">one method</span>.
            </motion.h2>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-7 md:col-start-6"
          >
            <div className="p-2 rounded-[2rem] bg-[#F6F3ED] ring-1 ring-[#E6E1D6] shadow-[0_10px_36px_-14px_rgba(120,100,70,0.14)]">
              <div className="rounded-[calc(2rem-0.375rem)] bg-white divide-y divide-[#E6E1D6] border-y border-[#E6E1D6]">
                {services.map((s, i) => {
                  const open = openIdx === i
                  return (
                    <motion.div key={s.slug} variants={fadeUp}>
                      <button
                        type="button"
                        onClick={() => setOpenIdx(open ? -1 : i)}
                        className="w-full grid grid-cols-12 items-center py-6 text-left px-6 md:px-8"
                        aria-expanded={open}
                      >
                        <span className="col-span-2 md:col-span-1 font-mono text-xs tracking-[0.28em] text-[#A89C87]">
                          0{i + 1}
                        </span>
                        <span className={`col-span-9 md:col-span-10 font-serif text-2xl md:text-3xl transition-colors duration-400 ${open ? 'text-[#C2A27C]' : 'text-[#2B2113]'}`}>
                          {s.title}
                        </span>
                        <span className={`col-span-1 justify-self-end transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${open ? 'rotate-45 text-[#C2A27C]' : 'text-[#A89C87]'}`}>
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
                            <div className="grid grid-cols-12 gap-x-6 pb-7 md:pb-8 px-6 md:px-8">
                              <div className="col-span-12 md:col-span-10 md:col-start-2">
                                <p className="text-[#2B2113] text-lg leading-relaxed mb-3">
                                  {s.summary}
                                </p>
                                <p className="text-[#7B6B53] leading-relaxed">{s.detail}</p>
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
      </section>

      {/* Process timeline */}
      <section className="bg-[#F6F3ED] py-24 md:py-36">
        <div className="container-editorial">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
            <div>
              <SectionLabel index="02" label="Our Process" className="mb-6" />
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="font-serif text-display-md leading-[1.06] text-balance max-w-2xl text-[#2B2113]"
                style={{ fontFamily: 'Clash Display, Geist, serif' }}
              >
                Six steps, drawn <span className="italic font-light">slowly</span>.
              </motion.h2>
            </div>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="text-[#7B6B53] max-w-sm"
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
                className="p-2 rounded-[2rem] bg-[#FDFBF7] ring-1 ring-[#E6E1D6] shadow-[0_10px_30px_-14px_rgba(120,100,70,0.14)]"
              >
                <div className="rounded-[calc(2rem-0.375rem)] bg-white px-6 py-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.55)]">
                  <div className="flex items-baseline gap-4 mb-5">
                    <span className="font-serif text-5xl md:text-6xl text-[#C2A27C] leading-none">
                      {p.step}
                    </span>
                    <span className="font-mono text-[0.62rem] tracking-[0.32em] uppercase text-[#A89C87]">
                      Step
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#2B2113] mb-3" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
                    {p.title}
                  </h3>
                  <p className="text-[#7B6B53] leading-relaxed">{p.body}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* Why us — vertical editorial stack. Each reason is a row with a
          colossal numeral, a serif title and body text indented to the right.
          Replaces the 2x2 identical panel grid. */}
      <section className="py-24 md:py-36">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-8 gap-y-10 mb-16 md:mb-20">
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
              className="col-span-12 md:col-span-8 md:col-start-5 font-serif text-display-md leading-[1.06] text-balance text-[#2B2113]"
              style={{ fontFamily: 'Clash Display, Geist, serif' }}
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
                className="mb-8 last:mb-0"
              >
                <div className="p-2 rounded-[2rem] bg-[#F6F3ED] ring-1 ring-[#E6E1D6] shadow-[0_10px_36px_-14px_rgba(120,100,70,0.14)]">
                  <div className="rounded-[calc(2rem-0.375rem)] bg-white px-6 py-8 grid grid-cols-12 gap-x-6 gap-y-5">
                    <span className="col-span-3 md:col-span-2 font-serif text-[clamp(3rem,7vw,6rem)] leading-[0.85] text-[#C2A27C]">
                      {r.num}
                    </span>
                    <h3 className="col-span-9 md:col-span-5 self-end font-serif text-2xl md:text-4xl text-[#2B2113] leading-tight" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
                      {r.title}
                    </h3>
                    <p className="col-span-12 md:col-span-4 md:col-start-9 self-end text-[#7B6B53] leading-relaxed max-w-md">
                      {r.body}
                    </p>
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#2B2113] text-[#FDFBF7] py-24 md:py-36">
        <div className="container-editorial flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="font-serif text-display-lg leading-[1.02] text-balance max-w-3xl"
            style={{ fontFamily: 'Clash Display, Geist, serif' }}
          >
            Have a project in <span className="italic font-light">mind</span>?
          </motion.h2>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#FDFBF7] text-[#2B2113] px-6 py-3 text-sm uppercase tracking-[0.2em] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#C2A27C] hover:text-[#FDFBF7] active:scale-[0.98]"
            >
              Tell us about it
              <span className="grid place-items-center w-8 h-8 rounded-full bg-black/5 text-[#2B2113] group-hover:bg-white/15 group-hover:text-[#FDFBF7] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
                &#8594;
              </span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
