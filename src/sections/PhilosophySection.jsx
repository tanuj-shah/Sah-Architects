import { motion } from 'framer-motion'
import { fadeUp, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import Picture from '../components/Picture'

const PHILOSOPHY_IMG = '/img/Buildings/lance-anderson-QdAAasrZhdk-unsplash.jpg'

export default function PhilosophySection() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-deep text-cream">
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 h-full w-full"
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 2.4, ease: easeCinema }}
        >
          <Picture
            src={PHILOSOPHY_IMG}
            alt="A weathered coastal house held above the sea by a low granite plinth"
            sizes="100vw"
            className="h-full w-full object-cover"
            pictureClassName="block h-full w-full"
          />
        </motion.div>
        <div className="absolute inset-0 bg-ink-deep/72" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/55 via-transparent to-ink-deep/75" />
        {/* Subtle amber ambient orb */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/4 right-[10%] h-[420px] w-[420px] rounded-full blur-3xl opacity-25"
          style={{
            background: 'radial-gradient(closest-side, rgba(194,162,124,0.6), transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 container-editorial py-section">
        <SectionLabel index="005" label="Philosophy" className="mb-14" light />

        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          {/* Massive serif quote spanning 11 cols with extreme leading.
              Quote marks are oversized chevron-style, set in their own gutter. */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 lg:col-span-11 relative pt-8 md:pt-0"
          >
            <span
              aria-hidden
              className="absolute left-0 md:-left-8 -top-2 md:-top-20 font-display fr-display text-accent/45 text-[5rem] sm:text-[8rem] md:text-[clamp(8rem,14vw,16rem)] leading-none italic font-light"
            >
              “
            </span>
            <blockquote className="font-display fr-display text-balance text-[clamp(1.85rem,5vw,4.75rem)] leading-[1.06] md:leading-[1.04] tracking-[-0.012em] text-cream relative pl-10 md:pl-0">
              We do not draw <span className="italic font-light text-cream/85">buildings</span>. We draw the long, quiet days that will be lived inside them, and let the architecture follow from there.
            </blockquote>
          </motion.div>

          {/* Attribution split — line + author meta, year right-flush */}
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 mt-8 md:mt-16 grid grid-cols-12 gap-x-6 items-end"
          >
            <div className="col-span-12 md:col-span-6 flex items-center gap-5">
              <span className="block h-px w-16 bg-accent" />
              <div>
                <p className="font-display fr-display text-2xl md:text-3xl text-cream tracking-[-0.005em]">
                  Sahir A. Halvorsen
                </p>
                <p className="text-eyebrow-sm uppercase text-cream/65 mt-1">Founding Principal</p>
              </div>
            </div>
            <div className="col-span-12 md:col-span-5 md:col-start-8 md:text-right flex md:flex-col gap-2 md:gap-1 items-baseline md:items-end">
              <span className="font-mono text-[0.62rem] tracking-[0.32em] uppercase text-cream/60">
                Studio Manifesto · Excerpt 003
              </span>
              <span className="font-display fr-display text-cream/80 text-xl tracking-[-0.005em]">
                Drawn 2018
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
