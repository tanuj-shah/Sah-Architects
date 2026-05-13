import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { easeCinema } from '../animations/variants'
import NestedCTA from '../components/NestedCTA'
import PillBadge from '../components/PillBadge'

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100dvh] items-center bg-bg-primary overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full blur-3xl opacity-50 animate-orb-drift"
        style={{
          background: 'radial-gradient(closest-side, rgba(194,162,124,0.28), transparent 70%)',
        }}
      />

      <div className="container-editorial relative grid grid-cols-12 gap-x-6 gap-y-12 py-32 pt-44">
        <div className="col-span-12 md:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeCinema, delay: 0.1 }}
            className="mb-8"
          >
            <PillBadge tone="accent">404 · Page not found</PillBadge>
          </motion.div>
          <h1 className="font-display fr-display text-balance text-ink">
            {['A doorway', 'with no room behind it.'].map((line, i) => (
              <span
                key={i}
                className="block overflow-hidden text-[clamp(2.6rem,7.5vw,6.5rem)] leading-[0.96] tracking-[-0.022em]"
              >
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, ease: easeCinema, delay: 0.3 + i * 0.1 }}
                  className="block"
                >
                  {i === 1 ? <span className="italic font-light text-ink/70">{line}</span> : line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeCinema, delay: 0.8 }}
            className="mt-7 max-w-md text-text-muted leading-relaxed text-lg"
          >
            The page you were looking for has either been moved, archived, or never quite existed. We have a small studio: things sometimes get rearranged.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeCinema, delay: 1 }}
            className="mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <NestedCTA to="/" tone="dark" size="lg">Return home</NestedCTA>
            <NestedCTA to="/projects" tone="ghost-dark" size="lg" icon="✶">Browse projects</NestedCTA>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: easeCinema, delay: 1.1 }}
          className="col-span-12 md:col-span-3 md:col-start-10 flex md:items-end"
        >
          <div className="bezel-shell rounded-bezel-sm w-full">
            <div className="rounded-[calc(1.25rem-0.375rem)] bg-cream px-5 py-5">
              <p className="text-eyebrow-sm uppercase text-accent-deep mb-3">Studio</p>
              <p className="text-sm text-ink leading-relaxed">14 Karl Johans Gate</p>
              <p className="text-sm text-text-muted leading-relaxed">0150 Oslo, Norway</p>
              <p className="mt-4 text-sm text-ink">hello@saharchitects.com</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
