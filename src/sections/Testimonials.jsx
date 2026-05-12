import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeUp, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import { testimonials } from '../data/projects'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const item = testimonials[active]

  return (
    <section className="bg-bg-secondary py-section">
      <div className="container-editorial">
        <SectionLabel index="06" label="Voices" className="mb-12" />

        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 md:col-span-10 lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.8, ease: easeCinema }}
              >
                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="font-serif text-balance text-[clamp(1.6rem,4.5vw,3.5rem)] leading-[1.12]"
                >
                  <span className="text-accent font-light italic">“</span>
                  {item.quote}
                  <span className="text-accent font-light italic">”</span>
                </motion.p>
                <div className="mt-10 flex items-center gap-4">
                  <span className="h-px w-10 bg-accent" />
                  <p className="text-eyebrow uppercase">
                    <span className="text-ink">{item.name}</span>
                    <span className="px-2 text-text-faint">·</span>
                    <span className="text-text-muted normal-case tracking-normal text-sm">
                      {item.role}
                    </span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Double-Bezel control cluster */}
        <div className="mt-12 md:mt-14 inline-flex flex-wrap items-center gap-2 bg-ink/[0.04] ring-1 ring-inset ring-ink/[0.06] rounded-full p-1.5"
          style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.6) inset, 0 16px 36px -28px rgba(31,41,55,0.2)' }}
        >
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
          <div className="px-3 font-mono text-[0.7rem] tracking-[0.28em] uppercase text-text-muted">
            {String(active + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
          </div>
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
      className="group/disc relative flex h-11 w-11 items-center justify-center rounded-full bg-bg-primary text-ink transition-all duration-[600ms] ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-ink hover:text-cream active:scale-[0.95]"
      style={{
        boxShadow:
          'inset 0 1px 0 rgba(255,255,255,0.65), inset 0 0 0 1px rgba(31,41,55,0.06)',
      }}
    >
      <span className="text-[0.95rem] leading-none transition-transform duration-[500ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/disc:scale-110">
        {icon}
      </span>
    </button>
  )
}
