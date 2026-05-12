import { motion } from 'framer-motion'
import { fadeUp, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import Picture from '../components/Picture'

const PHILOSOPHY_IMG = '/img/Buildings/lance-anderson-QdAAasrZhdk-unsplash.jpg'

export default function PhilosophySection() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-cream">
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
        <div className="absolute inset-0 bg-ink/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/60" />
      </div>

      <div className="relative z-10 container-editorial py-16 sm:py-20 md:py-section">
        <SectionLabel index="05" label="Philosophy" className="mb-12" light />

        <div className="grid grid-cols-12 gap-x-6">
          <motion.blockquote
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 lg:col-span-10 font-serif text-balance text-[clamp(1.8rem,5vw,4.25rem)] leading-[1.08]"
          >
            “We do not draw <span className="italic font-light">buildings</span>. We draw the long, quiet days that will be lived inside them, and let the architecture follow from there.”
          </motion.blockquote>

          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 mt-12 flex flex-wrap items-end justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <span className="block h-px w-12 bg-accent" />
              <span className="text-eyebrow uppercase text-cream/80">
                Sahir A. Halvorsen · Founding Principal
              </span>
            </div>
            <div className="font-mono text-[0.62rem] tracking-[0.32em] uppercase text-cream/55">
              Studio Manifesto · Excerpt 003
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
