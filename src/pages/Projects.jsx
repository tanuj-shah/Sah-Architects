import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { projects, categories } from '../data/projects'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import Picture from '../components/Picture'

const HERO_IMG = '/img/Buildings/naksha-banwao-QSXDXnYE8WQ-unsplash.jpg'

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.category === active)),
    [active]
  )

  return (
    <div>
      {/* Atmospheric hero header */}
      <section className="relative h-[78dvh] min-h-[520px] w-full overflow-hidden bg-ink">
        <motion.div
          className="absolute inset-0 h-full w-full"
          initial={{ scale: 1.12, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease: easeCinema }}
        >
          <Picture
            src={HERO_IMG}
            alt="An exterior canopy of a contemporary civic building"
            sizes="100vw"
            eager
            className="h-full w-full object-cover"
            pictureClassName="block h-full w-full"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/35 via-ink-deep/15 to-ink-deep/65" />

        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-14 md:px-12 md:pb-20">
          <div className="container-editorial w-full">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easeCinema, delay: 0.4 }}
              className="font-mono text-[0.7rem] tracking-[0.32em] uppercase text-cream/75 mb-6"
            >
              002 / Selected Works · 2012 / 2024
            </motion.p>
            <h1 className="font-serif text-cream text-balance">
              {['An archive of', 'quiet architecture.'].map((line, i) => (
                <span key={i} className="block overflow-hidden text-[clamp(2.75rem,8vw,7rem)] leading-[0.98]">
                  <motion.span
                    className="block"
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1, ease: easeCinema, delay: 0.5 + i * 0.1 }}
                  >
                    {i === 1 ? <span className="italic font-light">{line}</span> : line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easeCinema, delay: 0.9 }}
              className="mt-6 max-w-xl text-cream/80 leading-relaxed"
            >
              A curated record of residential, civic, interior and landscape commissions, selected for what they reveal about our way of working.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Sticky filter bar */}
      <section className="sticky top-[64px] md:top-[72px] z-30 bg-bg-primary/85 backdrop-blur border-b border-line/70">
        <div className="container-editorial flex flex-wrap items-center justify-between gap-y-3 py-4">
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => {
              const isActive = active === cat
              const count =
                cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length
              return (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`relative whitespace-nowrap px-4 py-2 text-[0.72rem] tracking-[0.28em] uppercase transition-colors duration-400 ${
                    isActive ? 'text-ink' : 'text-text-muted hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cat-pill"
                      transition={{ type: 'spring', stiffness: 240, damping: 28 }}
                      className="absolute inset-0 bg-ink"
                    />
                  )}
                  <span className={`relative ${isActive ? 'text-bg-primary' : ''}`}>
                    {cat}
                    <span className={`ml-2 font-mono ${isActive ? 'text-bg-primary/60' : 'text-text-faint'}`}>
                      {String(count).padStart(2, '0')}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
          <div className="hidden md:flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.28em] uppercase text-text-muted">
            <span className="block h-1.5 w-1.5 rounded-full bg-accent" />
            Showing {String(filtered.length).padStart(2, '0')} works
          </div>
        </div>
      </section>

      {/* Editorial grid */}
      <section className="py-section-sm md:py-section">
        <div className="container-editorial">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-12 gap-x-6 gap-y-14 md:gap-y-20"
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
  // Editorial offset rhythm — every 5th card sized large, every 7th narrow & offset
  const isWide = index % 5 === 0
  const isOffset = index % 7 === 3
  const colSpan = isWide ? 'col-span-12 lg:col-span-8' : 'col-span-12 md:col-span-6 lg:col-span-4'
  const offsetCls = isOffset ? 'lg:col-start-3' : ''
  const aspect = isWide ? '16 / 10' : index % 3 === 1 ? '3 / 4' : '4 / 5'
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.article
      layout
      variants={fadeUp}
      exit={{ opacity: 0, y: 16, transition: { duration: 0.4 } }}
      className={`${colSpan} ${offsetCls} group`}
    >
      <Link to={`/projects/${project.slug}`} className="block">
        <div
          className="relative overflow-hidden bg-bg-secondary"
          style={{ aspectRatio: aspect }}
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
              sizes={isWide
                ? '(min-width: 1024px) 66vw, 100vw'
                : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'}
              className="h-full w-full object-cover img-hover grayscale-[12%] group-hover:grayscale-0 transition-[filter] duration-700"
              pictureClassName="block h-full w-full"
            />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-deep/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-600" />
          <div className="absolute left-4 top-4 flex items-center gap-2 bg-bg-primary/85 backdrop-blur px-2.5 py-1 text-[0.6rem] tracking-[0.28em] uppercase text-ink">
            <span className="block h-1 w-1 rounded-full bg-accent" />
            {project.category}
          </div>
          <div className="absolute right-4 bottom-4 font-mono text-[0.62rem] tracking-[0.28em] uppercase text-cream/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            {num}
          </div>
        </div>

        <div className="pt-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-2xl md:text-3xl text-ink leading-tight">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm text-text-muted">
              {project.location} <span className="px-1.5 text-text-faint">·</span> {project.year}
            </p>
          </div>
          <span className="mt-2 text-text-faint group-hover:text-accent group-hover:translate-x-1 transition-all duration-500 ease-cinema">
            →
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
