import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../data/projects'
import { fadeUp, viewportOnce, easeCinema } from '../animations/variants'
import Picture from '../components/Picture'
import FilmGrain from '../components/FilmGrain'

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
          <p className="font-serif text-4xl mb-4">Project not found.</p>
          <button onClick={() => navigate('/projects')} className="link-underline text-eyebrow uppercase">
            ← Return to projects
          </button>
        </div>
      </div>
    )
  }

  return (
    <article className="bg-[#FDFBF7]">
      <FilmGrain />
      {/* Fullscreen hero */}
      <section className="relative h-[100dvh] w-full overflow-hidden bg-[#FDFBF7]">
        <motion.div
          className="absolute inset-0 h-full w-full"
          initial={{ scale: 1.12 }}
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
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDFBF7]/55 via-[#FDFBF7]/80 to-[#FDFBF7]" />

        <div className="relative z-10 h-full flex flex-col justify-end px-6 pb-16 md:px-12 md:pb-24">
          <div className="container-editorial w-full">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9, ease: easeCinema }}
              className="flex items-center gap-4 text-[0.7rem] tracking-[0.32em] uppercase text-[#A89C87] mb-6"
            >
              <span className="font-mono">{String(idx + 1).padStart(3, '0')}</span>
              <span className="h-px w-10 bg-[#E6E1D6]" />
              <span className="text-[#C2A27C]">{project.category}</span>
              <span className="h-px w-10 bg-[#E6E1D6]" />
              <span>{project.location}</span>
            </motion.div>

            <h1 className="overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.1, ease: easeCinema, delay: 0.5 }}
                className="block font-serif text-[#2B2113] text-[clamp(2.75rem,9vw,8rem)] leading-[0.96] text-balance"
                style={{ fontFamily: 'Clash Display, Geist, serif' }}
              >
                {project.title}
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.9, ease: easeCinema }}
              className="mt-5 max-w-xl text-base md:text-lg text-[#7B6B53] leading-relaxed italic font-serif"
            >
              {project.tagline}
            </motion.p>

            {/* Meta strip */}
            <motion.dl
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.9, ease: easeCinema }}
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 border-t border-[#E6E1D6] pt-8 text-[#2B2113]"
            >
              <MetaItem label="Year" value={project.year} />
              <MetaItem label="Area" value={project.area} />
              <MetaItem label="Category" value={project.category} />
              <MetaItem label="Client" value={project.client} />
            </motion.dl>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 md:py-36">
        <div className="container-editorial grid grid-cols-12 gap-x-8 gap-y-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-4"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#C2A27C] mb-4">The project</p>
            <p className="font-serif text-2xl md:text-3xl leading-snug text-[#2B2113]" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
              {project.tagline}
            </p>
          </motion.div>
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-7 md:col-start-6 text-[#2B2113] leading-relaxed text-base md:text-lg space-y-6"
          >
            <p>{project.description}</p>
            <p className="text-[#7B6B53]">{project.intent}</p>
          </motion.div>
        </div>
      </section>

      {/* Editorial gallery */}
      <section className="bg-[#F6F3ED] py-24 md:py-36">
        <div className="container-editorial">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#C2A27C] mb-3">Gallery</p>
              <h2 className="font-serif text-display-md leading-[1.06] text-balance max-w-2xl text-[#2B2113]" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
                A slow walk <span className="italic font-light">through the building</span>.
              </h2>
            </div>
            <p className="hidden md:block font-mono text-[0.7rem] tracking-[0.28em] uppercase text-[#A89C87]">
              {String(project.gallery.length).padStart(2, '0')} images
            </p>
          </div>

          <motion.div
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-12 gap-x-6 gap-y-6 md:gap-y-10"
          >
            {project.gallery.map((src, i) => {
              const layout = galleryLayout(i)
              return (
                <motion.button
                  key={src + i}
                  type="button"
                  variants={fadeUp}
                  onClick={() => setLightbox(i)}
                  className={`${layout.col} group text-left`}
                  aria-label={`Open image ${i + 1} of ${project.gallery.length}`}
                >
                  <div className="p-2 rounded-[2rem] bg-[#FDFBF7] ring-1 ring-[#E6E1D6] shadow-[0_10px_36px_-14px_rgba(120,100,70,0.14)]">
                    <div
                      className="overflow-hidden rounded-[calc(2rem-0.375rem)] bg-white"
                      style={{ aspectRatio: layout.aspect }}
                    >
                      <Picture
                        src={src}
                        alt={`${project.title}, view ${i + 1}`}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="h-full w-full object-cover img-hover"
                        pictureClassName="block h-full w-full"
                      />
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Design concept + materials */}
      <section className="py-24 md:py-36">
        <div className="container-editorial grid grid-cols-12 gap-x-8 gap-y-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-5"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#C2A27C] mb-5">Design concept</p>
            <h3 className="font-serif text-display-md leading-[1.08] text-balance text-[#2B2113]" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
              Material, light <span className="italic font-light">and quiet detail</span>.
            </h3>
          </motion.div>
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-7"
          >
            <div className="p-2 rounded-[2rem] bg-[#F6F3ED] ring-1 ring-[#E6E1D6] shadow-[0_10px_36px_-14px_rgba(120,100,70,0.14)]">
              <ul className="rounded-[calc(2rem-0.375rem)] bg-white divide-y divide-[#E6E1D6]">
                {project.materials.map((m, i) => (
                  <li key={m} className="grid grid-cols-12 items-center py-5 px-6">
                    <span className="col-span-2 font-mono text-xs tracking-[0.28em] text-[#A89C87]">
                      M·{String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="col-span-10 font-serif text-xl md:text-2xl text-[#2B2113]" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
                      {m}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Next project */}
      {nextProject && (
        <section className="relative isolate overflow-hidden bg-[#2B2113] text-[#FDFBF7]">
          <div className="absolute inset-0">
            <Picture
              src={nextProject.cover}
              alt=""
              aria-hidden
              sizes="100vw"
              className="h-full w-full object-cover opacity-45"
              pictureClassName="block h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2B2113] via-[#2B2113]/80 to-[#2B2113]/50" />
          </div>
          <Link to={`/projects/${nextProject.slug}`} className="relative z-10 block">
            <div className="container-editorial py-20 md:py-section group">
              <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#D8CDBE] mb-6">
                Next project · {String(((idx + 1) % projects.length) + 1).padStart(3, '0')}
              </p>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <h3 className="font-serif text-balance text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.02] group-hover:text-[#C2A27C] transition-colors duration-700" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
                  {nextProject.title}
                </h3>
                <div className="flex items-center gap-5 text-[#E5DACB]">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-medium">
                    {nextProject.location} · {nextProject.year}
                  </span>
                  <span className="h-12 w-12 border border-[#E5DACB]/50 flex items-center justify-center group-hover:bg-[#C2A27C] group-hover:border-[#C2A27C] transition-colors duration-500">
                    →
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-ink/95 flex items-center justify-center p-4 md:p-12"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setLightbox(null) }}
              className="absolute top-5 right-5 h-12 w-12 text-cream border border-cream/30 hover:bg-cream hover:text-ink transition-colors duration-400"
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
            >
              <Picture
                src={project.gallery[lightbox]}
                alt={`${project.title}, view ${lightbox + 1}`}
                sizes="92vw"
                eager
                className="max-h-[88vh] max-w-[92vw] object-contain shadow-2xl"
                pictureClassName="block"
              />
            </motion.div>
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-4 text-cream/75 font-mono text-[0.7rem] tracking-[0.28em] uppercase">
              <button
                onClick={(e) => { e.stopPropagation(); setLightbox((p) => (p - 1 + project.gallery.length) % project.gallery.length) }}
                className="px-3 py-2 border border-cream/30 hover:bg-cream hover:text-ink transition-colors duration-400"
              >
                ← Prev
              </button>
              <span>
                {String(lightbox + 1).padStart(2, '0')} / {String(project.gallery.length).padStart(2, '0')}
              </span>
              <button
                onClick={(e) => { e.stopPropagation(); setLightbox((p) => (p + 1) % project.gallery.length) }}
                className="px-3 py-2 border border-cream/30 hover:bg-cream hover:text-ink transition-colors duration-400"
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
      <dt className="text-[0.62rem] tracking-[0.32em] uppercase text-[#A89C87] mb-2">{label}</dt>
      <dd className="font-serif text-lg md:text-xl text-[#2B2113]" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
        {value}
      </dd>
    </div>
  )
}

function galleryLayout(i) {
  const cycle = i % 6
  switch (cycle) {
    case 0: return { col: 'col-span-12 md:col-span-8', aspect: '16 / 10' }
    case 1: return { col: 'col-span-12 sm:col-span-6 md:col-span-4', aspect: '3 / 4' }
    case 2: return { col: 'col-span-12 sm:col-span-6 md:col-span-5', aspect: '4 / 5' }
    case 3: return { col: 'col-span-12 sm:col-span-6 md:col-span-7', aspect: '4 / 3' }
    case 4: return { col: 'col-span-12 md:col-span-6 md:col-start-4', aspect: '3 / 2' }
    default: return { col: 'col-span-12 sm:col-span-6 md:col-span-6', aspect: '4 / 3' }
  }
}
