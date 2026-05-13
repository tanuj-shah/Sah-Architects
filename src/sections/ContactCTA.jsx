import { motion } from 'framer-motion'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import Picture from '../components/Picture'
import PillBadge from '../components/PillBadge'
import NestedCTA from '../components/NestedCTA'

const CTA_IMG = '/img/Buildings/edgar-louis-WnnPvEQOgPw-unsplash.jpg'

export default function ContactCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-deep text-cream">
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 h-full w-full opacity-45"
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 2.2, ease: easeCinema }}
        >
          <Picture
            src={CTA_IMG}
            alt=""
            aria-hidden
            sizes="100vw"
            className="h-full w-full object-cover"
            pictureClassName="block h-full w-full"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/85 via-ink-deep/65 to-ink-deep/95" />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/3 left-[10%] h-[420px] w-[420px] rounded-full blur-3xl opacity-30"
          style={{
            background: 'radial-gradient(closest-side, rgba(194,162,124,0.5), transparent 70%)',
          }}
        />
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative z-10 container-editorial py-section"
      >
        <div className="grid grid-cols-12 gap-x-6 gap-y-12 items-start">
          {/* LEFT — editorial copy */}
          <div className="col-span-12 lg:col-span-8">
            <motion.div variants={fadeUp} className="mb-8">
              <PillBadge tone="light">Open for 2025 commissions · 03 slots</PillBadge>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display fr-display text-balance text-[clamp(2.5rem,7vw,6rem)] leading-[0.98] tracking-[-0.02em]"
            >
              Let&apos;s design something <span className="italic font-light text-cream/85">extraordinary</span> together.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-cream/75 leading-relaxed text-lg"
            >
              We accept a small number of new commissions each year. If your project resonates with our work, we would be glad to hear from you.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <NestedCTA to="/contact" tone="light" size="lg">
                Book a consultation
              </NestedCTA>
              <NestedCTA to="/projects" tone="ghost-light" size="lg" icon="✶">
                See our work
              </NestedCTA>
            </motion.div>
          </div>

          {/* RIGHT — meta panel, double-bezel on glass */}
          <motion.aside
            variants={fadeUp}
            custom={1}
            className="col-span-12 lg:col-span-4 lg:mt-6"
          >
            <div className="bezel-shell rounded-bezel-md ring-cream/10 bg-cream/[0.04]">
              <div
                className="rounded-[calc(1.75rem-0.375rem)] bg-cream/[0.06] backdrop-blur-md px-6 py-7 sm:px-8 sm:py-9 ring-1 ring-inset ring-cream/10"
                style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
              >
                <p className="text-eyebrow-sm uppercase text-accent-soft mb-4">Studio response</p>
                <p className="font-display fr-display text-3xl md:text-4xl text-cream leading-tight tracking-[-0.012em]">
                  Five working days
                </p>
                <p className="mt-2 text-sm text-cream/65 leading-relaxed">
                  Personally, from a named principal. Never an auto-reply, never a junior intake.
                </p>
                <ul className="mt-6 space-y-3 text-cream/85 text-sm">
                  <li className="flex items-baseline gap-3">
                    <span className="font-mono text-[0.62rem] tracking-[0.28em] uppercase text-cream/55 w-12">M</span>
                    <span>hello@saharchitects.com</span>
                  </li>
                  <li className="flex items-baseline gap-3">
                    <span className="font-mono text-[0.62rem] tracking-[0.28em] uppercase text-cream/55 w-12">T</span>
                    <span>+47 22 17 04 18</span>
                  </li>
                  <li className="flex items-baseline gap-3">
                    <span className="font-mono text-[0.62rem] tracking-[0.28em] uppercase text-cream/55 w-12">A</span>
                    <span>Oslo · Copenhagen</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.aside>
        </div>
      </motion.div>
    </section>
  )
}
