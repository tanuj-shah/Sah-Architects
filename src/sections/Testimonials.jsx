import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeUp, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import { testimonials } from '../data/projects'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const item = testimonials[active]

  return (
    <section className="relative bg-bg-secondary py-section overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full blur-3xl opacity-40"
        style={{
          background: 'radial-gradient(closest-side, rgba(194,162,124,0.22), transparent 70%)',
        }}
      />

      <div className="container-editorial relative">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-12 md:mb-16 items-end">
          <div className="col-span-12 md:col-span-7">
            <SectionLabel index="006" label="Voices" className="mb-7" />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="font-display fr-display text-[clamp(2.4rem,5.5vw,4.75rem)] leading-[0.98] tracking-[-0.018em] text-balance text-ink"
            >
              From the people we&apos;ve <span className="italic font-light text-ink/75">drawn for</span>.
            </motion.h2>
          </div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-4 md:col-start-9 flex md:items-end justify-start md:justify-end"
          >
            <p className="text-text-muted leading-relaxed max-w-md md:text-right">
              Clients of long-form projects across residential, civic and cultural commissions. We invite each one to write us a line, in their own words.
            </p>
          </motion.div>
        </div>

        {/* Editorial quote panel — double-bezel surface, vast serif quote inside */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="bezel-shell rounded-bezel-lg"
        >
          <div
            className="rounded-[calc(2.25rem-0.375rem)] bg-cream px-6 py-10 sm:px-12 sm:py-14 md:px-20 md:py-20 relative"
            style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.65)' }}
          >
            <span
              aria-hidden
              className="absolute left-8 top-2 md:left-16 md:top-4 font-display fr-display text-accent/40 text-[clamp(5rem,12vw,12rem)] leading-none italic font-light"
            >
              “
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                transition={{ duration: 0.8, ease: easeCinema }}
                className="relative z-10"
              >
                <p className="font-display fr-display text-balance text-[clamp(1.6rem,4vw,3.25rem)] leading-[1.12] tracking-[-0.012em] text-ink">
                  {item.quote}
                </p>
                <div className="mt-10 md:mt-14 grid grid-cols-12 gap-x-6 gap-y-4 items-center border-t border-line/70 pt-6">
                  <div className="col-span-12 md:col-span-7 flex items-center gap-4">
                    <span className="h-px w-10 bg-accent" />
                    <div>
                      <p className="font-display fr-display text-lg md:text-xl text-ink tracking-[-0.005em]">
                        {item.name}
                      </p>
                      <p className="text-eyebrow-sm uppercase text-text-faint mt-1">
                        {item.role}
                      </p>
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-4 md:col-start-9 flex md:justify-end items-center gap-3 font-mono text-[0.66rem] tracking-[0.28em] uppercase text-text-faint">
                    <span>{String(active + 1).padStart(2, '0')}</span>
                    <span>/</span>
                    <span>{String(testimonials.length).padStart(2, '0')}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Carousel disc cluster, sitting below the panel */}
        <div className="mt-10 flex items-center gap-3">
          <CarouselDisc
            onClick={() => setActive((p) => (p - 1 + testimonials.length) % testimonials.length)}
            ariaLabel="Previous testimonial"
            icon="←"
          />
          <CarouselDisc
            onClick={() => setActive((p) => (p + 1) % testimonials.length)}
            ariaLabel="Next testimonial"
            icon="→"
          />
          <ol className="ml-3 flex items-center gap-1">
            {testimonials.map((_, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Voice ${i + 1}`}
                  className="group/dot flex items-center justify-center h-11 w-11 -mx-1"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-700 ease-spring ${
                      active === i ? 'w-10 bg-ink' : 'w-3 bg-line group-hover/dot:bg-text-faint'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function CarouselDisc({ onClick, ariaLabel, icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="group/disc flex h-12 w-12 items-center justify-center rounded-full bg-cream text-ink border border-line transition-all duration-700 ease-spring hover:bg-ink hover:text-cream hover:border-ink active:scale-[0.95]"
      style={{
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.65), 0 8px 18px -10px rgba(43,33,19,0.18)',
      }}
    >
      <span className="text-base leading-none transition-transform duration-500 ease-spring group-hover/disc:scale-110">
        {icon}
      </span>
    </button>
  )
}
