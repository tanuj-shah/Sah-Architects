import { motion } from 'framer-motion'
import { easeCinema } from '../animations/variants'
import Picture from '../components/Picture'
import PillBadge from '../components/PillBadge'
import NestedCTA from '../components/NestedCTA'

const HERO_IMG = '/img/Buildings/zac-gudakov-5QLCohwVndQ-unsplash.jpg'

// Three lines instead of four. The first two carry the studio tagline,
// the italic third is the breath. Line count + a lower font ceiling keep
// the headline inside the hero without crowding the eyebrow, paragraph
// and CTAs that sit below it.
const TITLE_LINES = [
  'Designing spaces',
  'beyond structure,',
  'shaped by light and time.',
]

export default function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-ink">
      {/* Image, soft zoom on mount */}
      <motion.div
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.4, ease: easeCinema }}
        className="absolute inset-0 will-change-transform"
      >
        <Picture
          src={HERO_IMG}
          alt="A monolithic concrete civic building photographed at dusk"
          sizes="100vw"
          eager
          className="h-full w-full object-cover"
          pictureClassName="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/35 via-ink-deep/15 to-ink-deep/65" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-ink-deep/55" />
      </motion.div>

      {/* Frame corner brackets (subtle architectural framing) */}
      <div className="pointer-events-none absolute inset-4 md:inset-8 z-10">
        {[
          'absolute left-0 top-0 h-6 w-px bg-cream/45',
          'absolute left-0 top-0 h-px w-6 bg-cream/45',
          'absolute right-0 bottom-0 h-6 w-px bg-cream/45',
          'absolute right-0 bottom-0 h-px w-6 bg-cream/45',
        ].map((cls, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
            className={cls}
          />
        ))}
      </div>

      {/* Top meta strip */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.8, ease: easeCinema }}
        className="absolute top-0 left-0 right-0 z-20 hidden md:flex items-center justify-between px-12 pt-24 text-[0.7rem] tracking-[0.32em] uppercase text-cream/70"
      >
        <span>Oslo · Copenhagen · Stockholm</span>
        <span>Vol. XII · Selected Works 2012 / 2024</span>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex min-h-[100dvh] flex-col justify-end px-4 pb-16 sm:px-6 sm:pb-18 md:px-12 md:pb-24">
        <div className="max-w-[1400px] mx-auto w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.14, delayChildren: 0.45 } },
            }}
            className="grid grid-cols-12 gap-x-6 gap-y-8 md:gap-y-0"
          >
            {/* Eyebrow row: pill badge + collection index */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20, filter: 'blur(6px)' },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transition: { duration: 1, ease: easeCinema },
                },
              }}
              className="col-span-12 md:col-span-6 mb-6 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <PillBadge tone="light">Architectural Studio · Est. 2012</PillBadge>
              <span className="hidden sm:inline-flex items-center gap-3 text-[0.62rem] tracking-[0.32em] uppercase text-cream/55">
                <span className="font-mono">001 / 008</span>
                <span className="h-px w-8 bg-cream/30" />
                <span>Architecture · Interiors · Civic</span>
              </span>
            </motion.div>

            {/* Headline: clean editorial set with staggered fade-up reveal.
                No mask clipping (no overflow-hidden), so Playfair descenders
                ('y', 'p', 'g', italic tails) sit naturally inside their line.
                Single shared leading governs the whole h1 for predictable
                rhythm; the last line gets a hair of extra top space to
                signal the italic shift in cadence. */}
            <h1 className="col-span-12 md:col-span-7 font-serif text-cream text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.08] tracking-[-0.012em] mb-6 md:mb-8 max-w-3xl">
              {TITLE_LINES.map((line, i) => {
                const isLast = i === TITLE_LINES.length - 1
                return (
                  <motion.span
                    key={i}
                    className={`block ${isLast ? 'italic font-light text-cream/90 mt-1.5' : ''}`}
                    initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.95,
                      ease: easeCinema,
                      delay: 0.55 + i * 0.1,
                    }}
                  >
                    {line}
                  </motion.span>
                )
              })}
            </h1>

            {/* Supporting paragraph */}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 16, filter: 'blur(4px)' },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transition: { duration: 1, ease: easeCinema },
                },
              }}
              className="col-span-12 md:col-span-5 md:col-start-8 mt-4 md:mt-0 text-base md:text-lg text-cream/85 leading-relaxed max-w-md"
            >
              SAH Architects is a Scandinavian studio building quietly considered architecture across residential, civic and cultural commissions.
            </motion.p>

            {/* CTA row: Button-in-Button nested architecture, magnetic hover */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.9, ease: easeCinema },
                },
              }}
              className="col-span-12 mt-8 md:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <NestedCTA to="/projects" tone="light" size="lg">
                View selected works
              </NestedCTA>
              <NestedCTA to="/contact" tone="ghost-light" size="lg" icon="✶">
                Begin a conversation
              </NestedCTA>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Vertical scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 right-4 md:right-12 z-20 hidden xs:flex flex-col items-center gap-3 text-cream/70"
      >
        <span className="vertical-text text-[0.62rem] tracking-[0.36em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 10, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="block h-12 w-px bg-cream/40"
        />
      </motion.div>
    </section>
  )
}
