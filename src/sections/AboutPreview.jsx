import { motion } from 'framer-motion'
import { fadeUp, slideInLeft, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import Picture from '../components/Picture'
import NestedCTA from '../components/NestedCTA'

const stats = [
  { value: '12', label: 'Years in practice', meta: 'Est. 2012, Oslo' },
  { value: '42', label: 'Built commissions', meta: 'NO / DK / SE / FI' },
  { value: '04', label: 'Principals', meta: 'Each project, one name' },
  { value: '03', label: 'Mies shortlists', meta: '2018 · 2022 · 2024' },
]

export default function AboutPreview() {
  return (
    <section className="relative bg-bg-secondary py-section overflow-hidden">
      {/* Negative-space rule — vertical hairline running from top into the section */}
      <div aria-hidden className="absolute left-1/2 top-0 h-24 w-px bg-line/80" />

      <div className="container-editorial relative">
        <div className="grid grid-cols-12 gap-x-6 gap-y-14 items-center">
          {/* IMAGE STACK — mobile: clean stack (image + chip below).
              Lg+: Z-axis cascade with rotation + overlap. */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 lg:col-span-6 relative"
          >
            {/* MOBILE / TABLET — normal flow stack */}
            <div className="lg:hidden">
              <div className="bezel-shell rounded-bezel-lg">
                <div
                  className="bezel-core rounded-[calc(2.25rem-0.375rem)]"
                  style={{ aspectRatio: '4 / 5' }}
                >
                  <motion.div
                    className="absolute inset-0 h-full w-full"
                    initial={{ scale: 1.06 }}
                    whileInView={{ scale: 1 }}
                    viewport={viewportOnce}
                    transition={{ duration: 1.8, ease: easeCinema }}
                  >
                    <Picture
                      src="/img/Interior/jason-briscoe-UV81E0oXXWQ-unsplash.jpg"
                      alt="Soft interior light falling across a plastered wall and timber doorframe"
                      sizes="100vw"
                      className="h-full w-full object-cover"
                      pictureClassName="block h-full w-full"
                    />
                  </motion.div>
                </div>
              </div>
              {/* Chip below image — touch-safe normal flow */}
              <div className="mt-5 bezel-shell rounded-bezel-md">
                <div
                  className="rounded-[calc(1.75rem-0.375rem)] bg-cream px-6 py-6"
                  style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.65)' }}
                >
                  <p className="eyebrow-accent mb-3">A small studio</p>
                  <p className="font-display fr-display text-xl leading-snug tracking-[-0.005em] text-ink">
                    Twelve years, <span className="italic font-light text-ink/75">four principals</span>, fewer than ten projects a year.
                  </p>
                  <div className="mt-4 flex items-center gap-3 text-eyebrow-sm uppercase text-text-faint">
                    <span className="h-px w-8 bg-line" />
                    <span>Oslo · Est. 2012</span>
                  </div>
                </div>
              </div>
            </div>

            {/* LAPTOP+ — Z-axis cascade */}
            <div className="hidden lg:block relative min-h-[560px]">
              <div className="absolute left-0 top-0 w-[78%] bezel-shell rounded-bezel-lg -rotate-[1.5deg]">
                <div
                  className="bezel-core rounded-[calc(2.25rem-0.375rem)]"
                  style={{ aspectRatio: '4 / 5' }}
                >
                  <motion.div
                    className="absolute inset-0 h-full w-full"
                    initial={{ scale: 1.06 }}
                    whileInView={{ scale: 1 }}
                    viewport={viewportOnce}
                    transition={{ duration: 1.8, ease: easeCinema }}
                  >
                    <Picture
                      src="/img/Interior/jason-briscoe-UV81E0oXXWQ-unsplash.jpg"
                      alt=""
                      aria-hidden
                      sizes="40vw"
                      className="h-full w-full object-cover"
                      pictureClassName="block h-full w-full"
                    />
                  </motion.div>
                </div>
              </div>

              <div className="absolute -bottom-2 right-0 w-[58%] bezel-shell rounded-bezel-md rotate-[2deg]">
                <div
                  className="rounded-[calc(1.75rem-0.375rem)] bg-cream px-6 py-7"
                  style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.65)' }}
                >
                  <p className="eyebrow-accent mb-3">A small studio</p>
                  <p className="font-display fr-display text-2xl leading-snug tracking-[-0.005em] text-ink">
                    Twelve years, <span className="italic font-light text-ink/75">four principals</span>, fewer than ten projects a year.
                  </p>
                  <div className="mt-5 flex items-center gap-3 text-eyebrow-sm uppercase text-text-faint">
                    <span className="h-px w-8 bg-line" />
                    <span>Oslo · Est. 2012</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* COPY COLUMN — 5 cols, indent from gutter */}
          <div className="col-span-12 lg:col-span-5 lg:col-start-8 flex flex-col justify-center pt-8 lg:pt-0">
            <SectionLabel index="003" label="The Studio" className="mb-7" />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="font-display fr-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.02] tracking-[-0.015em] text-balance text-ink"
            >
              Architecture shaped by <span className="italic font-light text-ink/75">light, material</span> and the patience of time.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-7 max-w-md text-text-muted leading-relaxed"
            >
              Founded in Oslo in 2012, SAH is a Scandinavian practice working at the slow, careful intersection of architecture, interior and landscape. Every commission is led personally by a principal: from the first conversation to the last detail on site.
            </motion.p>

            {/* Stats grid — sits inside an editorial double-bezel surface */}
            <motion.div
              variants={fadeUp}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-10 bezel-shell rounded-bezel-md"
            >
              <dl
                className="grid grid-cols-2 rounded-[calc(1.75rem-0.375rem)] bg-cream divide-x divide-y divide-line/60"
                style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.65)' }}
              >
                {stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={`p-5 ${i < 2 ? 'border-t-0' : ''}`}
                  >
                    <dd className="font-display fr-display text-3xl md:text-4xl text-ink leading-none tracking-[-0.012em]">
                      {s.value}
                    </dd>
                    <dt className="mt-2 text-eyebrow-sm uppercase text-text-faint">{s.label}</dt>
                    <p className="mt-1 text-xs text-text-muted">{s.meta}</p>
                  </div>
                ))}
              </dl>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-10"
            >
              <NestedCTA to="/about" tone="dark">
                Read the full story
              </NestedCTA>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
