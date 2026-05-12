import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { projects, categories } from '../data/projects'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import Picture from '../components/Picture'
import FilmGrain from '../components/FilmGrain'
import SectionLabel from '../components/SectionLabel'

const HERO_IMG = '/img/Buildings/naksha-banwao-QSXDXnYE8WQ-unsplash.jpg'

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.category === active)),
    [active]
  )

  return (
    <div className="relative bg-[#FDFBF7] min-h-[100dvh]">
      <FilmGrain />
      {/* Editorial Luxury Hero Header */}
      <section className="relative min-h-[60dvh] sm:min-h-[70dvh] md:min-h-[520px] w-full overflow-hidden flex items-end pb-0 md:pb-0 bg-[#FDFBF7]">
        <motion.div
          className="absolute inset-0 h-full w-full"
          initial={{ scale: 1.08, opacity: 0.92 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: easeCinema }}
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
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDFBF7]/60 via-[#FDFBF7]/80 to-[#FDFBF7]" />
        <div className="relative z-10 flex flex-col w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 pt-20 sm:pt-24 md:pt-32 pb-12 sm:pb-16 md:pb-28">
          <SectionLabel index="002" label="Selected Works" className="mb-8" />
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: easeCinema }}
            className="font-serif text-[clamp(2.4rem,8vw,6.5rem)] leading-[0.98] text-[#2B2113] max-w-5xl mb-6 md:mb-8"
            style={{ fontFamily: 'Clash Display, Geist, serif' }}
          >
            An archive of <span className="italic font-light">quiet architecture.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: easeCinema, delay: 0.7 }}
            className="max-w-2xl text-[#6B5C3A] text-base sm:text-lg md:text-xl leading-relaxed mb-2"
          >
            A curated record of residential, civic, interior and landscape commissions, selected for what they reveal about our way of working.
          </motion.p>
        </div>
      </section>

      {/* Editorial filter bar */}
      <section className="sticky top-[64px] md:top-[72px] z-30 bg-[#FDFBF7]/90 backdrop-blur border-b border-[#E6E1D6]">
        <div className="container-editorial flex flex-wrap items-center justify-between gap-y-3 py-3 sm:py-4">
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => {
              const isActive = active === cat
              const count =
                cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length
              return (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`relative whitespace-nowrap px-4 py-2.5 min-h-[44px] text-[0.68rem] sm:text-[0.72rem] tracking-[0.2em] sm:tracking-[0.28em] uppercase rounded-full border border-[#E6E1D6] bg-white/60 shadow-[0_2px_8px_-2px_rgba(180,170,150,0.07)] transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isActive ? 'text-[#2B2113] border-[#C2A27C] bg-[#FDFBF7]' : 'text-[#A89C87] hover:text-[#2B2113]'
                  }`}
                >
                  {cat}
                  <span className={`ml-2 font-mono ${isActive ? 'text-[#C2A27C]' : 'text-[#D6CFC2]'}`}>
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>
          <div className="hidden md:flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.28em] uppercase text-[#A89C87]">
            <span className="block h-1.5 w-1.5 rounded-full bg-[#C2A27C]" />
            Showing {String(filtered.length).padStart(2, '0')} works
          </div>
        </div>
      </section>

      {/* Asymmetrical Bento Editorial Grid */}
      <section className="py-20 sm:py-24 md:py-36">
        <div className="container-editorial">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-12 gap-x-8 gap-y-14 sm:gap-y-18 md:gap-y-28"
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
  // Asymmetrical Bento: every 5th card is wide, every 7th is offset
  const isWide = index % 5 === 0
  const isOffset = index % 7 === 3
  const colSpan = isWide ? 'col-span-12 md:col-span-7 lg:col-span-8' : 'col-span-12 md:col-span-6 lg:col-span-4'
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
      <Link to={`/projects/${project.slug}`} className="block group">
        {/* Double-Bezel Card */}
        <div className="relative p-2 rounded-[2rem] bg-[#F6F3ED] ring-1 ring-[#E6E1D6] shadow-[0_8px_32px_-8px_rgba(180,170,150,0.07)]">
          <div
            className="relative overflow-hidden rounded-[calc(2rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]"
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
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#FDFBF7]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-600" />
            <div className="absolute left-4 top-4 flex items-center gap-2 bg-[#FDFBF7]/85 backdrop-blur px-2.5 py-1 text-[0.6rem] tracking-[0.28em] uppercase text-[#2B2113] rounded-full shadow-[0_2px_8px_-2px_rgba(180,170,150,0.07)]">
              <span className="block h-1 w-1 rounded-full bg-[#C2A27C]" />
              {project.category}
            </div>
            <div className="absolute right-4 bottom-4 font-mono text-[0.62rem] tracking-[0.28em] uppercase text-[#A89C87] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              {num}
            </div>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-[#2B2113] leading-tight" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#A89C87]">
              {project.location} <span className="px-1.5 text-[#D6CFC2]">·</span> {project.year}
            </p>
          </div>
          <span className="mt-1 sm:mt-2 text-[#D6CFC2] group-hover:text-[#C2A27C] group-hover:translate-x-1 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] text-2xl">
            &#8594;
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
