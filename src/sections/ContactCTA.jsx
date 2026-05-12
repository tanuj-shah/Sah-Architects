import { motion } from 'framer-motion'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import Picture from '../components/Picture'
import PillBadge from '../components/PillBadge'
import NestedCTA from '../components/NestedCTA'

const CTA_IMG = '/img/Buildings/edgar-louis-WnnPvEQOgPw-unsplash.jpg'

export default function ContactCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-cream">
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 h-full w-full opacity-50"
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
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/50 to-ink/85" />
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative z-10 container-editorial py-20 md:py-section text-center"
      >
        <motion.div variants={fadeUp} className="flex justify-center mb-8">
          <PillBadge tone="light">Let&apos;s begin a conversation</PillBadge>
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="font-serif text-balance text-[clamp(2.25rem,6vw,5rem)] leading-[1.04] max-w-4xl mx-auto"
        >
          Let&apos;s design something <span className="italic font-light">extraordinary</span> together.
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mt-7 mx-auto max-w-xl text-cream/75 leading-relaxed"
        >
          We accept a small number of new commissions each year. If your project resonates with our work, we would be glad to hear from you.
        </motion.p>
        <motion.div
          variants={fadeUp}
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center"
        >
          <NestedCTA to="/contact" tone="light" size="lg">
            Book a consultation
          </NestedCTA>
          <NestedCTA to="/projects" tone="ghost-light" size="lg" icon="✶">
            See our work
          </NestedCTA>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 font-mono text-[0.7rem] tracking-[0.32em] uppercase text-cream/55"
        >
          <span>hello@saharchitects.com</span>
          <span className="hidden sm:inline h-px w-8 bg-cream/30" />
          <span>+47 22 17 04 18</span>
          <span className="hidden sm:inline h-px w-8 bg-cream/30" />
          <span>Oslo · Copenhagen</span>
        </motion.div>
      </motion.div>
    </section>
  )
}
