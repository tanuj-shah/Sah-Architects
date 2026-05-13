import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { projects, categories } from '../data/projects'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import Picture from '../components/Picture'
import PillBadge from '../components/PillBadge'

const HERO_IMG = '/img/Buildings/naksha-banwao-QSXDXnYE8WQ-unsplash.jpg'

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.category === active)),
    [active]
  )

  return (
    <div className="relative bg-bg-primary min-h-[100dvh]">
      {/* HERO — editorial split. Left: typography, right: floating image pill stack. */}
      <section className="relative pt-28 sm:pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-32 h-[560px] w-[560px] rounded-full blur-3xl opacity-50 animate-orb-drift"
          style={{
            background: 'radial-gradient(closest-side, rgba(194,162,124,0.30), transparent 70%)',
          }}
        />

        <div className="container-editorial relative">
          <div className="grid grid-cols-12 gap-x-6 gap-y-14 items-end">
            <div className="col-span-12 lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.8, ease: easeCinema }}
                className="mb-7 flex flex-wrap items-center gap-4"
              >
                <PillBadge tone="accent">002 · Selected Works</PillBadge>
                <span className="hidden sm:inline-flex items-center gap-3 text-eyebrow-sm uppercase text-text-faint">
                  <span className="h-px w-8 bg-line" />
                  <span>2012 / 2024</span>
                </span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.1, ease: easeCinema, delay: 0.4 }}
                className="font-display fr-display text-ink text-[clamp(2.6rem,8vw,7rem)] leading-[0.94] tracking-[-0.022em] text-balance"
              >
                An archive of <span className="italic font-light text-ink/70">quiet architecture.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: easeCinema, delay: 0.7 }}
                className="mt-7 max-w-2xl text-text-muted text-base sm:text-lg leading-relaxed"
              >
                A curated record of residential, civic, interior and landscape commissions — selected for what they reveal about our way of working.
              </motion.p>
            </div>

            {/* Right image — single sculptural pill with rotation */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: easeCinema, delay: 0.6 }}
              className="col-span-12 lg:col-span-5 lg:col-start-8 relative"
            >
              <div className="bezel-shell rounded-bezel-lg lg:rotate-[2deg] mx-auto max-w-md lg:max-w-none">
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
                      alt="An exterior canopy of a contemporary civic building"
                      sizes="(min-width:1024px) 40vw, 90vw"
                      eager
                      className="h-full w-full object-cover"
                      pictureClassName="block h-full w-full"
                    />
                  </motion.div>
                </div>
              </div>
              {/* Stats chip */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.8, ease: easeCinema }}
                className="hidden lg:block absolute -left-6 bottom-10 bezel-shell rounded-bezel-sm"
              >
                <div className="rounded-[calc(1.25rem-0.375rem)] bg-cream px-5 py-4">
                  <p className="text-eyebrow-sm uppercase text-accent-deep mb-1">Archive</p>
                  <p className="font-display fr-display text-2xl text-ink leading-none tracking-[-0.005em]">
                    {String(projects.length).padStart(2, '0')} works
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FILTER BAR — sticky chip rail. Clears the floating navbar pill. */}
      <section className="sticky top-[80px] md:top-[100px] z-30">
        <div className="container-editorial">
          <div className="glass rounded-full px-2 py-2 md:px-3 flex items-center gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide flex-1 -my-1 py-1">
              {categories.map((cat) => {
                const isActive = active === cat
                const count = cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length
                return (
                  <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    className={`relative whitespace-nowrap px-4 min-h-[44px] inline-flex items-center text-[0.66rem] sm:text-[0.7rem] tracking-[0.22em] sm:tracking-[0.28em] uppercase font-medium rounded-full transition-all duration-700 ease-spring ${
                      isActive
                        ? 'bg-ink text-cream'
                        : 'text-text-muted hover:text-ink hover:bg-cream'
                    }`}
                  >
                    {cat}
                    <span className={`ml-2 font-mono text-[0.6rem] ${isActive ? 'text-accent-soft' : 'text-text-faint'}`}>
                      {String(count).padStart(2, '0')}
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="hidden md:flex items-center gap-2 pr-3 font-mono text-[0.66rem] tracking-[0.28em] uppercase text-text-muted shrink-0">
              <span className="block h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              {String(filtered.length).padStart(2, '0')} works
            </div>
          </div>
        </div>
      </section>

      {/* GRID — asymmetric bento with Z-axis cascade */}
      <section className="py-section">
        <div className="container-editorial">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-12 gap-x-6 gap-y-16 sm:gap-y-20 md:gap-y-28"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

function ProjectCard({ project, index }) {
  // Asymmetric bento cycle of 6 layouts so the grid never feels mechanical.
  const layout = cardLayout(index)
  const num = String(index + 1).padStart(3, '0')

  return (
    <motion.article
      layout
      variants={fadeUp}
      exit={{ opacity: 0, y: 20, transition: { duration: 0.4 } }}
      className={`${layout.col} ${layout.start} ${layout.offset} group`}
    >
      <Link to={`/projects/${project.slug}`} className="block">
        <div className="bezel-shell rounded-bezel-lg" style={{ borderRadius: layout.radius }}>
          <div
            className="bezel-core"
            style={{
              borderRadius: `calc(${layout.radius} - 0.375rem)`,
              aspectRatio: layout.aspect,
            }}
          >
            <motion.div
              className="absolute inset-0 h-full w-full"
              initial={{ scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 1.4, ease: easeCinema }}
            >
              <Picture
                src={project.image}
                alt={project.title}
                sizes={layout.sizes}
                className="h-full w-full object-cover transition-all duration-[1400ms] ease-spring grayscale-[14%] group-hover:grayscale-0 group-hover:scale-[1.04]"
                pictureClassName="block h-full w-full"
              />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-deep/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute left-4 top-4 md:left-5 md:top-5">
              <PillBadge tone="light" dot>{project.category}</PillBadge>
            </div>
            <div className="absolute right-4 top-4 md:right-5 md:top-5 font-mono text-[0.62rem] tracking-[0.28em] uppercase text-cream/75">
              {num}
            </div>
            <div className="absolute left-5 bottom-5 right-5 flex items-end justify-between opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-700 ease-spring">
              <p className="text-cream/85 text-sm leading-snug max-w-[80%]">
                {project.tagline}
              </p>
              <span className="font-mono text-[0.62rem] tracking-[0.28em] uppercase text-cream/85">
                {project.year}
              </span>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
          <div>
            <h3 className={`font-display fr-display text-ink leading-[1.04] tracking-[-0.012em] ${
              layout.bigTitle ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'
            }`}>
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-text-muted">
              {project.location}
              <span className="px-1.5 text-text-faint">·</span>
              {project.year}
              <span className="px-1.5 text-text-faint">·</span>
              <span className="text-accent-deep">{project.area}</span>
            </p>
          </div>
          <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-ink/[0.05] text-ink/60 transition-all duration-700 ease-spring group-hover:bg-ink group-hover:text-cream group-hover:translate-x-1 group-hover:-translate-y-px group-hover:scale-105">
            →
          </span>
        </div>
      </Link>
    </motion.article>
  )
}

function cardLayout(i) {
  const cycle = i % 6
  switch (cycle) {
    case 0:
      return {
        col: 'col-span-12 md:col-span-8',
        start: '',
        offset: '',
        aspect: '16 / 11',
        radius: '2.5rem',
        sizes: '(min-width:1024px) 60vw, 100vw',
        bigTitle: true,
      }
    case 1:
      return {
        col: 'col-span-12 md:col-span-4',
        start: '',
        offset: 'md:mt-16 lg:mt-32',
        aspect: '3 / 4',
        radius: '2rem',
        sizes: '(min-width:1024px) 30vw, 100vw',
      }
    case 2:
      return {
        col: 'col-span-12 md:col-span-5',
        start: 'md:col-start-3',
        offset: '',
        aspect: '4 / 5',
        radius: '2.25rem',
        sizes: '(min-width:1024px) 40vw, 100vw',
      }
    case 3:
      return {
        col: 'col-span-12 md:col-span-6',
        start: 'md:col-start-8',
        offset: 'md:mt-12',
        aspect: '4 / 3',
        radius: '2rem',
        sizes: '(min-width:1024px) 45vw, 100vw',
      }
    case 4:
      return {
        col: 'col-span-12 md:col-span-7',
        start: 'md:col-start-2',
        offset: '',
        aspect: '3 / 2',
        radius: '2.25rem',
        sizes: '(min-width:1024px) 55vw, 100vw',
        bigTitle: true,
      }
    default:
      return {
        col: 'col-span-12 md:col-span-4',
        start: 'md:col-start-9',
        offset: 'md:mt-16',
        aspect: '4 / 5',
        radius: '2rem',
        sizes: '(min-width:1024px) 30vw, 100vw',
      }
  }
}
