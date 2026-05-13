import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import Picture from '../components/Picture'
import PillBadge from '../components/PillBadge'

const featured = projects.filter((p) => p.featured).slice(0, 3)

export default function FeaturedProjects() {
  const [first, second, third] = featured

  return (
    <section className="relative bg-bg-primary py-section overflow-hidden">
      {/* Faint amber wash at the left edge for visual depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -left-40 h-[420px] w-[420px] rounded-full blur-3xl opacity-40"
        style={{
          background:
            'radial-gradient(closest-side, rgba(194,162,124,0.22), transparent 70%)',
        }}
      />

      <div className="container-editorial relative">
        {/* Header — editorial split: tall serif left, meta + link right */}
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-20 md:mb-28 items-end">
          <div className="col-span-12 md:col-span-7">
            <SectionLabel index="002" label="Selected Works" className="mb-7" />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="font-display fr-display text-[clamp(2.4rem,5.5vw,4.75rem)] leading-[0.98] tracking-[-0.018em] text-balance text-ink"
            >
              A small body of work, <span className="italic font-light text-ink/75">held to the long view.</span>
            </motion.h2>
          </div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-4 md:col-start-9 flex flex-col gap-5"
          >
            <p className="text-text-muted leading-relaxed">
              Three works that summarise the year — a fjord house, a harbour tower, a civic library — each held to the same patient method.
            </p>
            <Link
              to="/projects"
              className="link-underline text-eyebrow-sm uppercase text-ink hover:text-accent-deep transition-colors duration-500 w-fit"
            >
              View the full archive <span aria-hidden>↗</span>
            </Link>
          </motion.div>
        </div>

        {/* Editorial cascade: 12-col asymmetric layout. The first piece spans
            wide and tall, anchored left; the second floats up-right with a
            soft offset; the third nests below the first with a horizontal
            text pair on its right. */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-12 gap-x-6 gap-y-16 md:gap-y-24"
        >
          {first && (
            <FeatureCard
              project={first}
              index={1}
              className="col-span-12 md:col-span-7"
              aspect="4 / 5"
              radius="2.5rem"
              big
            />
          )}
          {second && (
            <FeatureCard
              project={second}
              index={2}
              className="col-span-12 md:col-span-5 md:col-start-8 md:-mt-12 lg:-mt-24"
              aspect="3 / 4"
              radius="2rem"
            />
          )}
          {third && (
            <div className="col-span-12 md:col-span-12 grid grid-cols-12 gap-x-6 gap-y-10 items-center">
              <FeatureCard
                project={third}
                index={3}
                className="col-span-12 md:col-span-8 md:col-start-2"
                aspect="16 / 10"
                radius="2.25rem"
              />
              <motion.div
                variants={fadeUp}
                className="hidden md:flex flex-col gap-4 md:col-span-3 md:col-start-10"
              >
                <p className="text-eyebrow-sm uppercase text-accent-deep">Note</p>
                <p className="font-display fr-display text-2xl leading-snug text-ink">
                  A civic <span className="italic font-light text-ink/75">commons</span>, drawn slowly.
                </p>
                <p className="text-sm text-text-muted leading-relaxed">
                  Recognised by Dezeen Awards 2023 · Residential of the Year. A reading room held by light.
                </p>
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

function FeatureCard({ project, index, className, aspect = '4/3', big = false, radius = '2rem' }) {
  const innerRadius = `calc(${radius} - 0.375rem)`
  const num = String(index).padStart(3, '0')

  return (
    <motion.article variants={fadeUp} className={`group ${className}`}>
      <Link
        to={`/projects/${project.slug}`}
        className="block transition-transform duration-700 ease-spring active:scale-[0.99]"
      >
        <div className="bezel-shell" style={{ borderRadius: radius }}>
          <div
            className="bezel-core"
            style={{
              borderRadius: innerRadius,
              aspectRatio: aspect.replace('/', ' / '),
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
                    ? '(min-width: 1024px) 60vw, 100vw'
                    : '(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw'
                }
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-spring group-hover:scale-[1.04]"
                pictureClassName="block h-full w-full"
              />
            </motion.div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-deep/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="absolute left-4 top-4 md:left-5 md:top-5">
              <PillBadge tone="light" dot>{project.category}</PillBadge>
            </div>

            <div className="absolute right-4 top-4 md:right-5 md:top-5 font-mono text-[0.62rem] tracking-[0.28em] uppercase text-cream/75">
              {num}
            </div>

            <div className="absolute right-4 bottom-4 md:right-5 md:bottom-5 font-mono text-[0.62rem] tracking-[0.28em] uppercase text-cream/85 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-700 ease-spring">
              {project.year}
            </div>
          </div>
        </div>

        <div className="pt-7 md:pt-8 flex items-start justify-between gap-6">
          <div>
            <h3
              className={`font-display fr-display text-ink leading-[1.04] tracking-[-0.012em] ${
                big ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'
              }`}
            >
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-text-muted">
              {project.location}
              <span className="px-2 text-text-faint">·</span>
              {project.year}
              <span className="px-2 text-text-faint">·</span>
              <span className="text-accent-deep">{project.area}</span>
            </p>
          </div>

          <span
            aria-hidden
            className="mt-1 flex h-11 w-11 items-center justify-center rounded-full bg-ink/[0.06] text-ink/70 transition-all duration-700 ease-spring group-hover:bg-ink group-hover:text-cream group-hover:translate-x-1 group-hover:-translate-y-px group-hover:scale-105"
          >
            <span className="text-sm leading-none">→</span>
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
