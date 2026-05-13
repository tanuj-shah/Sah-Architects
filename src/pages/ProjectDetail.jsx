import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../data/projects'
import { fadeUp, viewportOnce, easeCinema } from '../animations/variants'
import Picture from '../components/Picture'
import PillBadge from '../components/PillBadge'
import NestedCTA from '../components/NestedCTA'

export default function ProjectDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()

  const project = projects.find((p) => p.slug === slug)
  const idx = project ? projects.indexOf(project) : -1
  const nextProject = idx >= 0 ? projects[(idx + 1) % projects.length] : null

  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    if (!project) return
    document.body.style.overflow = lightbox !== null ? 'hidden' : ''
    const len = project.gallery.length
    const onKey = (e) => {
      if (lightbox === null) return
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') setLightbox((p) => (p + 1) % len)
      if (e.key === 'ArrowLeft') setLightbox((p) => (p - 1 + len) % len)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, project])

  if (!project) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6 text-center">
        <div>
          <p className="font-display fr-display text-5xl mb-4 text-ink">Project not found.</p>
          <button onClick={() => navigate('/projects')} className="link-underline text-eyebrow-sm uppercase">
            ← Return to projects
          </button>
        </div>
      </div>
    )
  }

  return (
    <article className="bg-bg-primary">
      {/* HERO — fullscreen image + sculptural caption card overlay */}
      <section className="relative h-[100dvh] w-full overflow-hidden bg-ink-deep">
        <motion.div
          className="absolute inset-0 h-full w-full"
          initial={{ scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease: easeCinema }}
        >
          <Picture
            src={project.cover}
            alt={project.title}
            sizes="100vw"
            eager
            className="h-full w-full object-cover"
            pictureClassName="block h-full w-full"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/40 via-transparent to-ink-deep/75" />

        {/* Top meta strip */}
        <div className="absolute top-24 md:top-32 left-0 right-0 z-10">
          <div className="container-editorial">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9, ease: easeCinema }}
              className="flex flex-wrap items-center gap-4 text-eyebrow-sm uppercase text-cream/85"
            >
              <Link to="/projects" className="link-underline hover:text-cream">
                ← Selected works
              </Link>
              <span className="h-px w-8 bg-cream/40" />
              <span className="font-mono text-cream/65">{String(idx + 1).padStart(3, '0')}</span>
              <span className="h-px w-8 bg-cream/40" />
              <span className="text-accent-soft">{project.category}</span>
            </motion.div>
          </div>
        </div>

        {/* Bottom sculptural caption block */}
        <div className="relative z-10 h-full flex flex-col justify-end pb-12 md:pb-20">
          <div className="container-editorial">
            <div className="grid grid-cols-12 gap-x-6 gap-y-8 items-end">
              <div className="col-span-12 lg:col-span-8">
                <h1 className="overflow-hidden">
                  <motion.span
                    initial={{ y: '108%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1.1, ease: easeCinema, delay: 0.55 }}
                    className="block font-display fr-display text-cream text-[clamp(2.75rem,9vw,8.5rem)] leading-[0.94] tracking-[-0.022em] text-balance"
                  >
                    {project.title}
                  </motion.span>
                </h1>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.9, ease: easeCinema }}
                  className="mt-5 max-w-xl text-cream/85 text-base md:text-lg leading-relaxed italic font-serif"
                >
                  {project.tagline}
                </motion.p>
              </div>

              {/* Meta panel — double-bezel on glass */}
              <motion.dl
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.9, ease: easeCinema }}
                className="col-span-12 lg:col-span-4 bezel-shell rounded-bezel-md ring-cream/10 bg-cream/[0.04]"
              >
                <div
                  className="rounded-[calc(1.75rem-0.375rem)] bg-cream/[0.06] backdrop-blur-md px-6 py-6 grid grid-cols-2 gap-x-6 gap-y-5 ring-1 ring-inset ring-cream/10"
                  style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
                >
                  <MetaItem label="Year" value={project.year} />
                  <MetaItem label="Area" value={project.area} />
                  <MetaItem label="Client" value={project.client} />
                  <MetaItem label="Location" value={project.location} />
                </div>
              </motion.dl>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW — editorial split with hairline rail */}
      <section className="py-section">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-12">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-5"
            >
              <p className="text-eyebrow-sm uppercase text-accent-deep mb-5">The project</p>
              <p className="font-display fr-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.012em] text-balance text-ink">
                {project.tagline}
              </p>
            </motion.div>
            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-6 md:col-start-7 text-ink leading-relaxed text-base md:text-lg space-y-6 md:pl-8 md:border-l md:border-line/70"
            >
              <p>{project.description}</p>
              <p className="text-text-muted">{project.intent}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* GALLERY — asymmetric cascade with stagger offsets */}
      <section className="bg-bg-secondary py-section overflow-hidden">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-14 md:mb-20 items-end">
            <div className="col-span-12 md:col-span-7">
              <p className="text-eyebrow-sm uppercase text-accent-deep mb-4">Gallery</p>
              <h2 className="font-display fr-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] tracking-[-0.018em] text-balance text-ink">
                A slow walk <span className="italic font-light text-ink/75">through the building</span>.
              </h2>
            </div>
            <div className="col-span-12 md:col-span-4 md:col-start-9 flex md:items-end md:justify-end">
              <p className="font-mono text-eyebrow-sm uppercase text-text-faint">
                {String(project.gallery.length).padStart(2, '0')} images · click to enlarge
              </p>
            </div>
          </div>

          <motion.div
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-12 gap-x-6 gap-y-10"
          >
            {project.gallery.map((src, i) => {
              const layout = galleryLayout(i)
              return (
                <motion.button
                  key={src + i}
                  type="button"
                  variants={fadeUp}
                  onClick={() => setLightbox(i)}
                  className={`${layout.col} ${layout.start} ${layout.offset} group text-left`}
                  aria-label={`Open image ${i + 1} of ${project.gallery.length}`}
                >
                  <div className="bezel-shell rounded-bezel-md">
                    <div
                      className="bezel-core rounded-[calc(1.75rem-0.375rem)]"
                      style={{ aspectRatio: layout.aspect }}
                    >
                      <Picture
                        src={src}
                        alt={`${project.title}, view ${i + 1}`}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="h-full w-full object-cover img-hover"
                        pictureClassName="block h-full w-full"
                      />
                      <div className="absolute right-4 bottom-4 font-mono text-[0.62rem] tracking-[0.28em] uppercase text-cream/0 group-hover:text-cream transition-colors duration-700 bg-ink-deep/0 group-hover:bg-ink-deep/60 px-2 py-1 rounded-full backdrop-blur-sm">
                        {String(i + 1).padStart(2, '0')} / {String(project.gallery.length).padStart(2, '0')}
                      </div>
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* MATERIALS — large serif treated as titles, paired with code-like meta */}
      <section className="py-section">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-x-6 gap-y-12">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-5"
            >
              <p className="text-eyebrow-sm uppercase text-accent-deep mb-5">Design concept</p>
              <h3 className="font-display fr-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.04] tracking-[-0.015em] text-balance text-ink">
                Material, light <span className="italic font-light text-ink/75">and quiet detail</span>.
              </h3>
              <p className="mt-6 text-text-muted leading-relaxed max-w-md">
                Each material was sampled at full scale on site, in the seasons it would be lived through. None of it is decorative — every junction is a structural decision.
              </p>
            </motion.div>
            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-12 md:col-span-6 md:col-start-7"
            >
              <ol className="border-t border-line">
                {project.materials.map((m, i) => (
                  <li
                    key={m}
                    className="group grid grid-cols-12 items-baseline gap-x-4 py-6 border-b border-line"
                  >
                    <span className="col-span-2 font-mono text-[0.66rem] tracking-[0.28em] uppercase text-text-faint">
                      M·{String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="col-span-9 font-display fr-display text-2xl md:text-3xl text-ink tracking-[-0.005em]">
                      {m}
                    </span>
                    <span className="col-span-1 text-right text-text-faint group-hover:text-accent-deep transition-colors duration-500">
                      ·
                    </span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEXT PROJECT — dark hero teaser */}
      {nextProject && (
        <section className="relative isolate overflow-hidden bg-ink-deep text-cream">
          <div className="absolute inset-0">
            <Picture
              src={nextProject.cover}
              alt=""
              aria-hidden
              sizes="100vw"
              className="h-full w-full object-cover opacity-40"
              pictureClassName="block h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-deep via-ink-deep/85 to-ink-deep/55" />
          </div>
          <Link to={`/projects/${nextProject.slug}`} className="relative z-10 block group">
            <div className="container-editorial py-section">
              <div className="grid grid-cols-12 gap-x-6 gap-y-10 items-end">
                <div className="col-span-12 lg:col-span-8">
                  <p className="text-eyebrow-sm uppercase text-accent-soft mb-6 flex items-center gap-3">
                    <span>Next project</span>
                    <span className="h-px w-12 bg-cream/30" />
                    <span className="font-mono">{String(((idx + 1) % projects.length) + 1).padStart(3, '0')}</span>
                  </p>
                  <h3 className="font-display fr-display text-balance text-[clamp(2.5rem,7vw,6rem)] leading-[0.98] tracking-[-0.02em] text-cream group-hover:text-accent-soft transition-colors duration-700">
                    {nextProject.title}
                  </h3>
                  <p className="mt-5 text-cream/75 max-w-md">
                    {nextProject.tagline}
                  </p>
                </div>
                <div className="col-span-12 lg:col-span-3 lg:col-start-10 flex lg:flex-col items-baseline lg:items-end justify-between gap-6">
                  <span className="text-eyebrow-sm uppercase text-cream/65">
                    {nextProject.location} · {nextProject.year}
                  </span>
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream/10 ring-1 ring-cream/20 text-cream transition-all duration-700 ease-spring group-hover:bg-accent group-hover:ring-accent group-hover:scale-110">
                    <span className="text-xl">→</span>
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-ink-deep/95 flex items-center justify-center p-4 md:p-12"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setLightbox(null) }}
              className="absolute top-5 right-5 h-12 w-12 rounded-full text-cream border border-cream/30 hover:bg-cream hover:text-ink transition-colors duration-500"
              aria-label="Close gallery"
            >
              ×
            </button>
            <motion.div
              key={lightbox}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.5, ease: easeCinema }}
              className="max-h-[88vh] max-w-[92vw]"
              onClick={(e) => e.stopPropagation()}
            >
              <Picture
                src={project.gallery[lightbox]}
                alt={`${project.title}, view ${lightbox + 1}`}
                sizes="92vw"
                eager
                className="max-h-[88vh] max-w-[92vw] object-contain shadow-2xl rounded-lg"
                pictureClassName="block"
              />
            </motion.div>
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3 text-cream/75 font-mono text-[0.66rem] tracking-[0.28em] uppercase bezel-shell rounded-full ring-cream/15 bg-cream/[0.04] backdrop-blur-md px-2 py-1.5">
              <button
                onClick={(e) => { e.stopPropagation(); setLightbox((p) => (p - 1 + project.gallery.length) % project.gallery.length) }}
                className="px-3 py-1.5 rounded-full hover:bg-cream/15 transition-colors duration-500"
              >
                ← Prev
              </button>
              <span className="px-2">
                {String(lightbox + 1).padStart(2, '0')} / {String(project.gallery.length).padStart(2, '0')}
              </span>
              <button
                onClick={(e) => { e.stopPropagation(); setLightbox((p) => (p + 1) % project.gallery.length) }}
                className="px-3 py-1.5 rounded-full hover:bg-cream/15 transition-colors duration-500"
              >
                Next →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}

function MetaItem({ label, value }) {
  return (
    <div>
      <dt className="text-[0.6rem] tracking-[0.28em] uppercase text-cream/55 mb-2 font-medium">{label}</dt>
      <dd className="font-display fr-display text-lg md:text-xl text-cream tracking-[-0.005em] leading-tight">
        {value}
      </dd>
    </div>
  )
}

function galleryLayout(i) {
  const cycle = i % 6
  switch (cycle) {
    case 0: return { col: 'col-span-12 md:col-span-8', start: '', offset: '', aspect: '16 / 10' }
    case 1: return { col: 'col-span-12 sm:col-span-6 md:col-span-4', start: '', offset: 'md:mt-20', aspect: '3 / 4' }
    case 2: return { col: 'col-span-12 sm:col-span-6 md:col-span-5', start: 'md:col-start-2', offset: '', aspect: '4 / 5' }
    case 3: return { col: 'col-span-12 sm:col-span-6 md:col-span-6', start: 'md:col-start-7', offset: 'md:mt-12', aspect: '4 / 3' }
    case 4: return { col: 'col-span-12 md:col-span-7', start: 'md:col-start-3', offset: '', aspect: '3 / 2' }
    default: return { col: 'col-span-12 sm:col-span-6 md:col-span-5', start: 'md:col-start-7', offset: 'md:mt-16', aspect: '4 / 5' }
  }
}
