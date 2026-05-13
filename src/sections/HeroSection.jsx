import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { easeCinema } from '../animations/variants'
import Picture from '../components/Picture'
import PillBadge from '../components/PillBadge'
import NestedCTA from '../components/NestedCTA'

const HERO_IMG = '/img/Buildings/zac-gudakov-5QLCohwVndQ-unsplash.jpg'
const HERO_SECOND = '/img/Interior/jason-briscoe-UV81E0oXXWQ-unsplash.jpg'
const HERO_THIRD = '/img/Buildings/lance-anderson-QdAAasrZhdk-unsplash.jpg'

// Editorial split hero. Left half holds an oversized serif headline, eyebrow
// pill and the CTAs. Right half holds an asymmetric Z-axis pill stack of three
// images, slightly rotated, with floating meta cards.

const TITLE_TOP = ['Designing spaces', 'beyond structure,']
const TITLE_BOTTOM = 'shaped by light & time.'

export default function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-bg-primary">
      {/* Ambient amber wash — pulled from the upper right corner */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-32 h-[680px] w-[680px] rounded-full blur-3xl opacity-60 animate-orb-drift"
        style={{
          background:
            'radial-gradient(closest-side, rgba(194,162,124,0.32), transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-32 h-[520px] w-[520px] rounded-full blur-3xl opacity-50"
        style={{
          background:
            'radial-gradient(closest-side, rgba(43,33,19,0.10), transparent 70%)',
        }}
      />

      <div className="relative z-10 pt-28 sm:pt-32 md:pt-40 pb-12 md:pb-20">
        <div className="container-editorial">
          {/* Top meta strip — vol. xii / collection index */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.9, ease: easeCinema }}
            className="hidden md:flex items-center justify-between text-[0.6rem] tracking-[0.32em] uppercase text-text-faint mb-12"
          >
            <span className="font-mono">Oslo · Copenhagen · Stockholm</span>
            <span className="flex items-center gap-3">
              <span className="block h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span>Vol. XII · Selected Works 2012 / 2024</span>
            </span>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
            }}
            className="grid grid-cols-12 gap-x-6 gap-y-12 items-start"
          >
            {/* LEFT — editorial copy block (7 cols) */}
            <div className="col-span-12 lg:col-span-7 relative">
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20, filter: 'blur(6px)' },
                  visible: {
                    opacity: 1, y: 0, filter: 'blur(0px)',
                    transition: { duration: 1, ease: easeCinema },
                  },
                }}
                className="mb-7 flex flex-wrap items-center gap-3 sm:gap-4"
              >
                <PillBadge tone="accent">Architectural Studio · Est. 2012</PillBadge>
                <span className="hidden sm:inline-flex items-center gap-3 text-[0.6rem] tracking-[0.32em] uppercase text-text-faint">
                  <span className="font-mono">001 / 008</span>
                  <span className="h-px w-8 bg-line" />
                  <span>Architecture · Interiors · Civic</span>
                </span>
              </motion.div>

              {/* Headline — vast variable serif, asymmetric */}
              <h1 className="font-display fr-display text-ink text-[clamp(2.5rem,7.5vw,6.25rem)] leading-[0.96] tracking-[-0.022em] mb-8 md:mb-10 text-balance">
                {TITLE_TOP.map((line, i) => (
                  <motion.span
                    key={i}
                    className="block"
                    initial={{ opacity: 0, y: 32, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 1, ease: easeCinema, delay: 0.5 + i * 0.1 }}
                  >
                    {line}
                  </motion.span>
                ))}
                <motion.span
                  initial={{ opacity: 0, y: 32, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 1, ease: easeCinema, delay: 0.7 }}
                  className="block italic font-light text-ink/75 mt-1"
                >
                  {TITLE_BOTTOM}
                </motion.span>
              </h1>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
                  visible: {
                    opacity: 1, y: 0, filter: 'blur(0px)',
                    transition: { duration: 1, ease: easeCinema },
                  },
                }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7 max-w-2xl mb-10"
              >
                <p className="text-base md:text-lg text-text-muted leading-relaxed">
                  SAH is a Scandinavian studio building quietly considered architecture across residential, civic and cultural commissions.
                </p>
                {/* Stats: full row on mobile (no abandoned rail), bordered column at sm+ */}
                <ul className="grid grid-cols-3 sm:flex sm:flex-col gap-3 text-sm text-ink-soft sm:border-l sm:border-line/70 sm:pl-5 pt-5 sm:pt-0 border-t border-line/70 sm:border-t-0">
                  <li className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
                    <span className="text-text-muted text-xs sm:text-sm">In practice</span>
                    <span className="font-display fr-display text-xl sm:text-lg text-ink">12 yrs</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
                    <span className="text-text-muted text-xs sm:text-sm">Built work</span>
                    <span className="font-display fr-display text-xl sm:text-lg text-ink">42</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
                    <span className="text-text-muted text-xs sm:text-sm">Per year</span>
                    <span className="font-display fr-display text-xl sm:text-lg text-ink">≤ 10</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeCinema } },
                }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4"
              >
                <NestedCTA to="/projects" tone="dark" size="lg">
                  View selected works
                </NestedCTA>
                <NestedCTA to="/contact" tone="ghost-dark" size="lg" icon="✶">
                  Begin a conversation
                </NestedCTA>
              </motion.div>
            </div>

            {/* RIGHT — Mobile: clean single-pill hero image with a small inline chip below.
                Lg+: full Z-axis cascade with three pills and rotational tilts. */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: easeCinema, delay: 0.6 }}
              className="col-span-12 lg:col-span-5 relative"
            >
              {/* ── MOBILE / TABLET (< lg) ─────────────────────────────
                  Single hero image at full-column width, sized by aspect
                  ratio. A small "In studio" chip sits flush below as
                  inline flow rather than absolutely positioned. */}
              <div className="lg:hidden">
                <div className="bezel-shell rounded-bezel-lg">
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
                        src={HERO_IMG}
                        alt="A monolithic concrete civic building photographed at dusk"
                        sizes="(min-width:1024px) 40vw, 90vw"
                        eager
                        className="h-full w-full object-cover"
                        pictureClassName="block h-full w-full"
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Inline studio chip — touch-friendly, normal flow */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4, duration: 0.9, ease: easeCinema }}
                  className="mt-4 flex items-center gap-3"
                >
                  <span className="text-eyebrow-sm uppercase text-accent-deep">In studio</span>
                  <span className="h-px flex-1 bg-line" />
                  <span className="font-display fr-display text-base text-ink">Hardanger House</span>
                  <span className="text-xs text-text-muted">2024</span>
                </motion.div>
              </div>

              {/* ── LAPTOP+ (lg+) ──────────────────────────────────────
                  Full Z-axis cascade with rotational tilts. */}
              <div className="hidden lg:block relative min-h-[640px]">
                {/* Primary image — top-right, slight tilt */}
                <div className="absolute right-0 top-0 w-[88%] bezel-shell rounded-bezel-lg rotate-[1.5deg]">
                  <div
                    className="bezel-core rounded-[calc(2.25rem-0.375rem)]"
                    style={{ aspectRatio: '4 / 5' }}
                  >
                    <motion.div
                      className="absolute inset-0 h-full w-full"
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 2.4, ease: easeCinema }}
                    >
                      <Picture
                        src={HERO_IMG}
                        alt="A monolithic concrete civic building photographed at dusk"
                        sizes="40vw"
                        eager
                        className="h-full w-full object-cover"
                        pictureClassName="block h-full w-full"
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Secondary image — bottom-left overlap, counter-tilt */}
                <div className="absolute left-0 bottom-0 w-[62%] bezel-shell rounded-bezel-md -rotate-[2deg]">
                  <div
                    className="bezel-core rounded-[calc(1.75rem-0.375rem)]"
                    style={{ aspectRatio: '4 / 5' }}
                  >
                    <motion.div
                      className="absolute inset-0 h-full w-full"
                      initial={{ scale: 1.12 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 2.6, ease: easeCinema, delay: 0.2 }}
                    >
                      <Picture
                        src={HERO_SECOND}
                        alt="Soft interior light through a plastered doorway"
                        sizes="30vw"
                        className="h-full w-full object-cover"
                        pictureClassName="block h-full w-full"
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Floating studio chip */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6, duration: 0.9, ease: easeCinema }}
                  className="absolute right-[-14px] top-[40%] z-10 bezel-shell rounded-bezel-sm"
                >
                  <div className="px-5 py-3.5 bg-cream rounded-[calc(1.25rem-0.375rem)]">
                    <p className="text-eyebrow-sm uppercase text-accent-deep mb-1">In studio</p>
                    <p className="font-display fr-display text-lg text-ink leading-tight">
                      Hardanger House
                    </p>
                    <p className="text-xs text-text-muted">Norway · 2024</p>
                  </div>
                </motion.div>

                {/* Third image — small circular pill */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.4, duration: 1, ease: easeCinema }}
                  className="absolute left-[8%] top-[36%] w-[32%] bezel-shell rounded-full rotate-[3deg]"
                >
                  <div
                    className="bezel-core rounded-full"
                    style={{ aspectRatio: '1 / 1' }}
                  >
                    <Picture
                      src={HERO_THIRD}
                      alt="A weathered coastal house at sundown"
                      sizes="16vw"
                      className="h-full w-full object-cover"
                      pictureClassName="block h-full w-full"
                    />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom row — recognition list. Mobile: tight 3-item line with
              "more" indicator. Desktop: full list with separators. */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.9, ease: easeCinema }}
            className="mt-16 md:mt-24 flex flex-col md:flex-row md:items-center md:justify-between gap-5 md:gap-6 border-t border-line/70 pt-6"
          >
            <p className="text-eyebrow-sm uppercase text-text-faint flex items-center gap-3">
              <span>Recognised by</span>
              <span className="h-px w-8 bg-line hidden sm:inline-block" />
            </p>
            <ul className="flex flex-wrap items-center gap-x-5 sm:gap-x-7 md:gap-x-10 gap-y-2 font-display fr-display text-ink/70 text-base sm:text-lg md:text-xl tracking-[-0.005em]">
              <li>Dezeen</li>
              <li className="text-text-faint" aria-hidden>·</li>
              <li>Mies van der Rohe</li>
              <li className="text-text-faint" aria-hidden>·</li>
              <li>Wallpaper*</li>
              <li className="hidden sm:inline text-text-faint" aria-hidden>·</li>
              <li className="hidden sm:inline">AR House</li>
              <li className="hidden md:inline text-text-faint" aria-hidden>·</li>
              <li className="hidden md:inline">Nordic Architecture</li>
            </ul>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-eyebrow-sm uppercase text-ink hover:text-accent-deep transition-colors duration-500 link-underline min-h-[44px] md:min-h-0"
            >
              Recognition <span aria-hidden>↗</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
