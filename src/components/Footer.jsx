import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../animations/variants'

const sitemap = [
  { label: 'Selected works', href: '/projects' },
  { label: 'The studio', href: '/about' },
  { label: 'Practice', href: '/services' },
  { label: 'Contact', href: '/contact' },
]

const socials = [
  { label: 'Instagram', handle: '@sah.architects' },
  { label: 'LinkedIn', handle: '/sah-architects' },
  { label: 'Behance', handle: '/saharchitects' },
  { label: 'Pinterest', handle: '/sah_studio' },
]

export default function Footer() {
  return (
    <footer className="relative bg-bg-secondary text-ink overflow-hidden">
      {/* Soft amber glow behind the chapter line — quiet, expensive. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(194,162,124,0.22), transparent 70%)',
        }}
      />

      <div className="container-editorial relative pt-section">
        {/* Editorial split chapter: vast serif headline (8 cols), short note (3 cols),
            divider running between them on lg+. */}
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-16 md:mb-24">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-8"
          >
            <p className="font-display fr-display text-[clamp(2.5rem,7vw,5.75rem)] leading-[0.98] tracking-[-0.018em] text-balance text-ink">
              Designing <span className="italic font-light text-ink/80">spaces beyond</span> structure.
            </p>
          </motion.div>
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-3 md:col-start-10 md:pl-6 md:border-l md:border-line/70 self-end"
          >
            <p className="text-eyebrow-sm uppercase text-accent-deep mb-3">Studio note</p>
            <p className="text-text-muted leading-relaxed">
              A Scandinavian practice working between residential, civic and cultural commissions across Northern Europe.
            </p>
          </motion.div>
        </div>

        {/* Asymmetric index row — Navigate spans wider as the "main spine",
            Channels / Studio / Enquiries stack tighter to the right. */}
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 sm:col-span-6 md:col-span-4"
          >
            <p className="eyebrow mb-6">Navigate</p>
            <nav className="flex flex-col gap-3">
              {sitemap.map((item, i) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="group inline-flex items-baseline gap-3 text-ink transition-colors duration-500 hover:text-accent-deep"
                >
                  <span className="font-mono text-[0.6rem] tracking-[0.28em] uppercase text-text-faint">
                    0{i + 1}
                  </span>
                  <span className="font-display fr-display text-xl md:text-2xl tracking-[-0.005em]">
                    {item.label}
                  </span>
                  <span className="ml-auto translate-x-0 opacity-0 transition-all duration-700 ease-spring group-hover:translate-x-1 group-hover:opacity-100">
                    →
                  </span>
                </Link>
              ))}
            </nav>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 sm:col-span-6 md:col-span-3"
          >
            <p className="eyebrow mb-6">Channels</p>
            <ul className="flex flex-col gap-3">
              {socials.map((s) => (
                <li key={s.label} className="flex items-baseline justify-between gap-3">
                  <span className="text-ink">{s.label}</span>
                  <a
                    href="#"
                    className="text-text-muted hover:text-accent-deep transition-colors duration-500 text-sm font-mono"
                  >
                    {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-6 md:col-span-2"
          >
            <p className="eyebrow mb-6">Studio</p>
            <address className="not-italic flex flex-col gap-2 text-sm">
              <span className="text-text-muted leading-snug">
                14 Karl Johans Gate
                <br />
                0150 Oslo, Norway
              </span>
              <span className="text-text-muted">+47 22 17 04 18</span>
            </address>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-6 md:col-span-3"
          >
            <p className="eyebrow mb-6">Enquiries</p>
            <a
              href="mailto:hello@saharchitects.com"
              className="font-display fr-display text-xl md:text-2xl text-ink hover:text-accent-deep transition-colors duration-500 link-underline break-words"
            >
              hello@saharchitects.com
            </a>
            <p className="mt-3 text-sm text-text-muted">
              We respond within five working days.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Massive type as visual mark — calibrated so the line fits the
          container at every breakpoint instead of being clipped on mobile. */}
      <div className="container-editorial relative mt-section-sm overflow-hidden">
        <p
          aria-hidden
          className="font-display fr-display text-[clamp(3.5rem,15vw,15rem)] leading-[0.85] tracking-[-0.03em] text-ink/[0.06] whitespace-nowrap select-none -mb-3 sm:-mb-6"
        >
          SAH · Architects
        </p>
      </div>

      <div className="container-editorial pb-10">
        <div className="hairline mb-6" />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[0.66rem] tracking-[0.28em] uppercase text-text-faint">
          <p>© {new Date().getFullYear()} SAH Architects · Drawn in Oslo</p>
          <ul className="flex items-center gap-4">
            <li className="hover:text-ink transition-colors duration-300 cursor-pointer">Privacy</li>
            <li className="h-px w-4 bg-line" aria-hidden />
            <li className="hover:text-ink transition-colors duration-300 cursor-pointer">Imprint</li>
            <li className="h-px w-4 bg-line" aria-hidden />
            <li className="hover:text-ink transition-colors duration-300 cursor-pointer">Press</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
