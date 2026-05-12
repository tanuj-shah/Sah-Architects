import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import Picture from '../components/Picture'
import PillBadge from '../components/PillBadge'

const featured = projects.filter((p) => p.featured).slice(0, 3)

export default function FeaturedProjects() {
  return (
    <section className="bg-bg-primary py-section">
      <div className="container-editorial">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12 md:mb-20">
          <div>
            <SectionLabel index="02" label="Selected Works" className="mb-6" />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="font-serif text-display-lg leading-[1.02] text-balance max-w-3xl"
            >
              A small body of work, <span className="italic font-light">held to the long view</span>.
            </motion.h2>
          </div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="md:pb-2"
          >
            <Link
              to="/projects"
              className="link-underline text-eyebrow uppercase text-ink hover:text-accent transition-colors duration-300"
            >
              All projects <span aria-hidden>→</span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-12 gap-x-6 gap-y-14 md:gap-y-20"
        >
          <FeatureCard
            project={featured[0]}
            className="col-span-12 md:col-span-7 lg:col-span-8"
            aspect="16/10"
            radius="2.5rem"
            big
          />
          <FeatureCard
            project={featured[1]}
            className="col-span-12 md:col-span-5 lg:col-span-4 lg:mt-24"
            aspect="3/4"
            radius="2rem"
          />
          <FeatureCard
            project={featured[2]}
            className="col-span-12 md:col-span-8 md:col-start-3 lg:col-span-7 lg:col-start-3"
            aspect="4/3"
            radius="2.25rem"
          />
        </motion.div>
      </div>
    </section>
  )
}

/**
 * Double-Bezel project card.
 *
 * Outer shell  : bg-ink/5 with a hairline ring, 1.5 padding, large radius.
 *                Reads like a machined aluminium tray.
 * Inner core   : the image well, with its own inner highlight and a slightly
 *                tighter radius calculated as `outer - padding`.
 */
function FeatureCard({ project, className, aspect = '4/3', big = false, radius = '2rem' }) {
  const innerRadius = `calc(${radius} - 0.375rem)`

  return (
    <motion.article variants={fadeUp} className={`group ${className}`}>
      <Link
        to={`/projects/${project.slug}`}
        className="block transition-transform duration-[700ms] ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.99]"
      >
        {/* OUTER SHELL */}
        <div
          className="relative bg-ink/[0.04] ring-1 ring-inset ring-ink/[0.06] p-1.5 transition-shadow duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:ring-ink/[0.12]"
          style={{
            borderRadius: radius,
            boxShadow:
              '0 1px 0 rgba(255,255,255,0.6) inset, 0 30px 60px -32px rgba(31,41,55,0.18)',
          }}
        >
          {/* INNER CORE — image well */}
          <div
            className="relative overflow-hidden bg-bg-secondary"
            style={{
              borderRadius: innerRadius,
              aspectRatio: aspect.replace('/', ' / '),
              boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.15), inset 0 0 0 1px rgba(31,41,55,0.04)',
            }}
          >
            <motion.div
              className="absolute inset-0 h-full w-full"
              initial={{ scale: 1.08, opacity: 0.85 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 1.6, ease: easeCinema }}
            >
              <Picture
                src={project.image}
                alt={project.title}
                sizes={
                  big
                    ? '(min-width: 1024px) 66vw, 100vw'
                    : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'
                }
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
                pictureClassName="block h-full w-full"
              />
            </motion.div>

            {/* Hover wash */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-deep/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            {/* Floating index badge — pill-style with backdrop blur */}
            <div className="absolute left-4 top-4 md:left-5 md:top-5">
              <PillBadge tone="dark" dot>{project.category}</PillBadge>
            </div>

            {/* Floating year, lower-right, only on hover */}
            <div className="absolute right-4 bottom-4 md:right-5 md:bottom-5 font-mono text-[0.62rem] tracking-[0.28em] uppercase text-cream/85 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-[600ms] ease-[cubic-bezier(0.32,0.72,0,1)]">
              {project.year}
            </div>
          </div>
        </div>

        {/* Caption row */}
        <div className="pt-6 md:pt-7 flex items-start justify-between gap-6">
          <div>
            <h3
              className={`font-serif text-ink leading-tight ${
                big ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl'
              }`}
            >
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm text-text-muted">
              {project.location}
              <span className="px-2 text-text-faint">·</span>
              {project.year}
            </p>
          </div>

          {/* Nested arrow disc — Button-in-Button micro-architecture */}
          <span
            aria-hidden
            className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-ink/[0.06] text-ink/70 transition-all duration-[600ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:bg-ink group-hover:text-cream group-hover:translate-x-1 group-hover:-translate-y-px group-hover:scale-105"
          >
            <span className="text-sm leading-none">→</span>
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
