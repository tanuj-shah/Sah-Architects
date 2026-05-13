import { motion } from 'framer-motion'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import PillBadge from '../components/PillBadge'
import NestedCTA from '../components/NestedCTA'

const info = [
  { label: 'Studio', value: '14 Karl Johans Gate', detail: '0150 Oslo, Norway' },
  { label: 'Hours', value: 'Mon to Fri', detail: '09:00 — 18:00 CET' },
  { label: 'Phone', value: '+47 22 17 04 18', detail: '+45 33 27 09 14' },
  { label: 'Press', value: 'press@saharchitects.com', detail: 'Editorial enquiries' },
]

const socials = [
  { label: 'Instagram', handle: '@sah.architects' },
  { label: 'LinkedIn', handle: '/sah-architects' },
  { label: 'Behance', handle: '/saharchitects' },
  { label: 'Pinterest', handle: '/sah_studio' },
]

const expect = [
  {
    step: '01',
    title: 'You write us a note',
    body: 'A few lines about the site, the intent and the timeline. Anything we should know.',
  },
  {
    step: '02',
    title: 'A principal reads it',
    body: 'Never an auto-reply. The four of us share the inbox; one will pick it up.',
  },
  {
    step: '03',
    title: 'We reply within five days',
    body: 'A personal letter back, with either a first conversation or an honest pass.',
  },
]

export default function Contact() {
  return (
    <div className="relative bg-bg-primary">
      {/* HERO HEADER */}
      <section className="relative pt-28 sm:pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-[20%] h-[440px] w-[440px] rounded-full blur-3xl opacity-50"
          style={{
            background: 'radial-gradient(closest-side, rgba(194,162,124,0.25), transparent 70%)',
          }}
        />

        <div className="container-editorial relative">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 items-end">
            <div className="col-span-12 md:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8, ease: easeCinema }}
                className="mb-7 flex flex-wrap items-center gap-4"
              >
                <PillBadge tone="accent">005 · Contact</PillBadge>
                <span className="hidden sm:inline-flex items-center gap-3 text-eyebrow-sm uppercase text-text-faint">
                  <span className="h-px w-8 bg-line" />
                  <span className="text-accent-deep">Open for 2025 commissions · 03 slots</span>
                </span>
              </motion.div>
              <h1 className="overflow-hidden font-display fr-display text-balance">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, ease: easeCinema, delay: 0.4 }}
                  className="block text-[clamp(2.4rem,5.5vw,5rem)] leading-[0.98] tracking-[-0.022em] text-ink"
                >
                  Write to us. <span className="italic font-light text-ink/70">We read every note.</span>
                </motion.span>
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75, duration: 0.9, ease: easeCinema }}
                className="mt-6 max-w-xl text-text-muted leading-relaxed text-base sm:text-lg"
              >
                There is no contact form. A few lines, sent directly, are better than a dropdown menu. A named principal will read what you send and write back personally.
              </motion.p>
            </div>

            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.9, ease: easeCinema }}
              className="col-span-12 md:col-span-3 md:col-start-10"
            >
              <div className="bezel-shell rounded-bezel-sm">
                <div className="rounded-[calc(1.25rem-0.375rem)] bg-cream px-5 py-5">
                  <p className="text-eyebrow-sm uppercase text-accent-deep mb-2">Reply time</p>
                  <p className="font-display fr-display text-3xl text-ink leading-none tracking-[-0.012em]">
                    5 days
                  </p>
                  <p className="mt-2 text-sm text-text-muted">
                    Personally, from a principal.
                  </p>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* DIRECT EMAIL PANEL — primary action, sculpturally framed */}
      <section className="container-editorial pb-section-sm">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="bezel-shell rounded-bezel-lg"
        >
          <div
            className="rounded-[calc(2.25rem-0.375rem)] bg-cream px-7 py-12 md:px-16 md:py-20 relative overflow-hidden"
            style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.65)' }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-32 -bottom-32 h-[420px] w-[420px] rounded-full blur-3xl opacity-50"
              style={{
                background: 'radial-gradient(closest-side, rgba(194,162,124,0.30), transparent 70%)',
              }}
            />

            <div className="relative grid grid-cols-12 gap-x-6 gap-y-10 items-end">
              <div className="col-span-12 lg:col-span-8">
                <p className="text-eyebrow-sm uppercase text-accent-deep mb-6">Direct enquiries</p>
                <a
                  href="mailto:hello@saharchitects.com"
                  className="group block font-display fr-display text-[clamp(2.2rem,6vw,5.25rem)] leading-[0.98] tracking-[-0.022em] text-ink hover:text-accent-deep transition-colors duration-700 ease-spring break-words"
                >
                  hello
                  <span className="text-ink/40">@</span>
                  saharchitects
                  <span className="text-ink/40">.com</span>
                  <span
                    aria-hidden
                    className="ml-3 inline-flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-ink text-cream align-middle transition-all duration-700 ease-spring group-hover:bg-accent group-hover:translate-x-1 group-hover:-translate-y-px group-hover:scale-105"
                  >
                    <span className="text-lg">↗</span>
                  </span>
                </a>
                <p className="mt-6 max-w-xl text-text-muted leading-relaxed">
                  Tell us where the project sits, what it would like to become, and the rough timeline. We&apos;ll write back personally with either an opening date for a first conversation or an honest pass.
                </p>
              </div>

              <div className="col-span-12 lg:col-span-3 lg:col-start-10">
                <ul className="space-y-5">
                  <li>
                    <p className="text-eyebrow-sm uppercase text-text-faint mb-1.5">Call</p>
                    <a
                      href="tel:+4722170418"
                      className="font-display fr-display text-xl text-ink hover:text-accent-deep transition-colors duration-500 tracking-[-0.005em]"
                    >
                      +47 22 17 04 18
                    </a>
                    <p className="text-sm text-text-muted mt-1">Oslo · Mon to Fri</p>
                  </li>
                  <li className="pt-4 border-t border-line/70">
                    <p className="text-eyebrow-sm uppercase text-text-faint mb-1.5">Visit</p>
                    <p className="font-display fr-display text-lg text-ink tracking-[-0.005em] leading-snug">
                      14 Karl Johans Gate<br />0150 Oslo
                    </p>
                    <p className="text-sm text-text-muted mt-1">By appointment</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* WHAT TO EXPECT — three-step editorial row */}
      <section className="container-editorial pb-section-sm">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12 items-start">
          <div className="col-span-12 md:col-span-4">
            <SectionLabel index="01" label="What to expect" className="mb-8" />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="font-display fr-display text-[clamp(1.85rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.012em] text-balance text-ink"
            >
              From note to <span className="italic font-light text-ink/70">first conversation</span>.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-6 text-text-muted leading-relaxed max-w-sm"
            >
              We keep the front door simple. The patience of our work begins here, in the first three steps.
            </motion.p>
          </div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-7 md:col-start-6 border-t border-line"
          >
            {expect.map((e) => (
              <motion.li
                key={e.step}
                variants={fadeUp}
                className="group grid grid-cols-12 items-baseline gap-x-4 py-8 md:py-10 border-b border-line"
              >
                <span className="col-span-3 md:col-span-2 font-display fr-display text-4xl md:text-5xl text-accent leading-none tracking-[-0.012em]">
                  {e.step}
                </span>
                <div className="col-span-9 md:col-span-10">
                  <h3 className="font-display fr-display text-xl md:text-2xl text-ink leading-tight tracking-[-0.005em] mb-2">
                    {e.title}
                  </h3>
                  <p className="text-text-muted leading-relaxed">{e.body}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* STUDIO META + CHANNELS — editorial split */}
      <section className="container-editorial pb-section">
        <div className="grid grid-cols-12 gap-x-6 gap-y-14 items-start">
          <div className="col-span-12 md:col-span-7">
            <SectionLabel index="02" label="Studio" className="mb-8" />
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="grid grid-cols-2 gap-x-6 gap-y-8"
            >
              {info.map((item) => (
                <motion.div key={item.label} variants={fadeUp}>
                  <p className="text-eyebrow-sm uppercase text-accent-deep mb-3">{item.label}</p>
                  <p className="font-display fr-display text-xl md:text-2xl text-ink mb-1 tracking-[-0.005em] leading-tight">
                    {item.value}
                  </p>
                  <p className="text-sm text-text-muted">{item.detail}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.aside
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-4 md:col-start-9"
          >
            <SectionLabel index="03" label="Channels" className="mb-8" />
            <ul className="border-t border-line">
              {socials.map((s) => (
                <li key={s.label} className="flex items-baseline justify-between gap-3 py-4 border-b border-line group">
                  <span className="font-display fr-display text-lg text-ink tracking-[-0.005em]">
                    {s.label}
                  </span>
                  <a
                    href="#"
                    className="text-text-muted hover:text-accent-deep transition-colors duration-500 link-underline font-mono text-sm"
                  >
                    {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </section>

      {/* MAP — sculptural full-bleed with floating address card */}
      <section className="relative">
        <div className="relative h-[440px] md:h-[560px] w-full overflow-hidden border-y border-line">
          <iframe
            title="SAH Architects · Oslo studio"
            src="https://www.openstreetmap.org/export/embed.html?bbox=10.7355%2C59.9095%2C10.7585%2C59.9195&layer=mapnik&marker=59.9145%2C10.7470"
            className="absolute inset-0 h-full w-full grayscale-[35%] opacity-90"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-bg-primary/10 mix-blend-multiply" />

          <div className="absolute left-5 bottom-5 md:left-12 md:bottom-12 max-w-sm">
            <div className="bezel-shell rounded-bezel-md">
              <div
                className="rounded-[calc(1.75rem-0.375rem)] bg-cream px-6 py-6"
                style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.65)' }}
              >
                <p className="text-eyebrow-sm uppercase text-accent-deep mb-3">Studio Oslo</p>
                <p className="font-display fr-display text-xl text-ink leading-snug tracking-[-0.005em]">
                  14 Karl Johans Gate<br />0150 Oslo, Norway
                </p>
                <a
                  href="https://www.openstreetmap.org/?mlat=59.9145&mlon=10.7470#map=17/59.9145/10.7470"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-5 inline-flex items-center gap-2 link-underline text-eyebrow-sm uppercase font-medium text-ink hover:text-accent-deep transition-colors duration-500"
                >
                  Open in maps <span aria-hidden>↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA — direct mail-to */}
      <section className="bg-ink-deep text-cream py-section">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 items-end">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-8 font-display fr-display text-[clamp(2.4rem,5.5vw,5rem)] leading-[0.98] tracking-[-0.02em] text-balance"
            >
              Send the first <span className="italic font-light text-cream/85">few lines</span>.
            </motion.h2>
            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-4 md:flex md:justify-end"
            >
              <NestedCTA href="mailto:hello@saharchitects.com" tone="light" size="lg">
                hello@saharchitects.com
              </NestedCTA>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
