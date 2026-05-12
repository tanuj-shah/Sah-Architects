import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { easeCinema } from '../animations/variants'

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100dvh] items-center bg-bg-primary">
      <div className="container-editorial grid grid-cols-12 gap-x-6 py-32">
        <div className="col-span-12 md:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeCinema, delay: 0.1 }}
            className="font-mono text-[0.7rem] tracking-[0.32em] uppercase text-text-muted mb-7"
          >
            404 · Page not found
          </motion.p>
          <h1 className="font-serif text-balance">
            {['A doorway', 'with no room behind it.'].map((line, i) => (
              <span
                key={i}
                className="block overflow-hidden text-[clamp(2.5rem,7vw,6rem)] leading-[0.98]"
              >
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, ease: easeCinema, delay: 0.3 + i * 0.1 }}
                  className="block"
                >
                  {i === 1 ? <span className="italic font-light">{line}</span> : line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeCinema, delay: 0.8 }}
            className="mt-7 max-w-md text-text-muted leading-relaxed"
          >
            The page you were looking for has either been moved, archived, or never quite existed. We have a small studio: things sometimes get rearranged.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeCinema, delay: 1 }}
            className="mt-12 flex flex-col sm:flex-row gap-4"
          >
            <Link to="/" className="btn bg-ink text-bg-primary hover:bg-accent">
              Return home
            </Link>
            <Link to="/projects" className="btn btn-ghost-dark">
              Browse projects
            </Link>
          </motion.div>
        </div>

        <div className="col-span-12 md:col-span-4 md:col-start-9 mt-16 md:mt-0 flex md:items-end">
          <div className="font-mono text-[0.7rem] tracking-[0.32em] uppercase text-text-muted leading-relaxed">
            <p className="text-ink mb-2">Studio</p>
            <p>14 Karl Johans Gate</p>
            <p>0150 Oslo, Norway</p>
            <p className="mt-6">hello@saharchitects.com</p>
          </div>
        </div>
      </div>
    </section>
  )
}
