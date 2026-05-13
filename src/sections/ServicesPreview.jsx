import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { fadeUp, stagger, viewportOnce } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'

const services = [
  { num: '01', title: 'Architectural Design', tag: 'Concept · Schematic · Construction', count: '14 projects' },
  { num: '02', title: 'Interior Design', tag: 'Joinery · Light · Material', count: '08 projects' },
  { num: '03', title: 'Master Planning', tag: 'Urban · Civic · Phasing', count: '04 projects' },
  { num: '04', title: 'Heritage & Renovation', tag: 'Listed · Reuse · Transformation', count: '06 projects' },
  { num: '05', title: 'Landscape Design', tag: 'Site · Planting · Public Realm', count: '05 projects' },
  { num: '06', title: 'Visualisation', tag: 'Stills · Animation · Books', count: '12 projects' },
]

export default function ServicesPreview() {
  return (
    <section className="bg-bg-primary py-section">
      <div className="container-editorial">
        {/* Editorial split header — eyebrow + headline left, supporting paragraph right */}
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-16 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <SectionLabel index="004" label="Practice" className="mb-7" />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="font-display fr-display text-[clamp(2.4rem,5.5vw,4.75rem)] leading-[0.98] tracking-[-0.018em] text-balance text-ink"
            >
              A full architectural <span className="italic font-light text-ink/75">practice, held small</span>.
            </motion.h2>
          </div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-4 md:col-start-9 flex md:items-end"
          >
            <p className="text-text-muted leading-relaxed max-w-md">
              Six interlocking disciplines, one method of working: slow, drawn by hand, present on every site. We accept only a small number of commissions each year.
            </p>
          </motion.div>
        </div>

        {/* List — alternating row offsets so the list reads as a typographic
            sentence rather than a spec table. Even rows align flush left,
            odd rows nudge right by one column on lg+. */}
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="border-t border-line"
        >
          {services.map((s, i) => {
            const offset = i % 2 === 1 ? 'lg:pl-12' : ''
            return (
              <motion.li
                key={s.num}
                variants={fadeUp}
                className={`border-b border-line group`}
              >
                <Link
                  to="/services"
                  className={`relative grid grid-cols-12 items-center gap-x-6 py-7 sm:py-8 md:py-9 transition-colors duration-500 ${offset}`}
                >
                  <span className="col-span-2 md:col-span-1 font-mono text-[0.66rem] tracking-[0.28em] uppercase text-text-faint group-hover:text-accent-deep transition-colors duration-500">
                    {s.num}
                  </span>
                  <span className="col-span-10 md:col-span-6 font-display fr-display text-2xl sm:text-3xl md:text-5xl leading-[1.02] tracking-[-0.012em] text-ink group-hover:text-accent-deep transition-colors duration-700 ease-spring">
                    {s.title}
                  </span>
                  <span className="hidden md:block col-span-3 text-eyebrow-sm uppercase text-text-muted">
                    {s.tag}
                  </span>
                  <span className="hidden md:flex col-span-2 items-center justify-end gap-3 text-text-faint">
                    <span className="font-mono text-[0.66rem] tracking-[0.28em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {s.count}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/[0.04] text-ink/60 group-hover:bg-ink group-hover:text-cream group-hover:translate-x-1 transition-all duration-700 ease-spring">
                      →
                    </span>
                  </span>
                  <span className="md:hidden col-span-12 -mt-1 text-eyebrow-sm uppercase text-text-faint">
                    {s.tag}
                  </span>
                  {/* Hover underline at the row baseline */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-0 bottom-0 h-px w-0 bg-accent transition-all duration-700 ease-spring group-hover:w-full"
                  />
                </Link>
              </motion.li>
            )
          })}
        </motion.ul>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 flex items-center justify-between gap-6"
        >
          <Link
            to="/services"
            className="link-underline text-eyebrow-sm uppercase text-ink hover:text-accent-deep transition-colors duration-500"
          >
            Read about our process <span aria-hidden>↗</span>
          </Link>
          <span className="hidden md:flex items-center gap-3 text-eyebrow-sm uppercase text-text-faint">
            <span className="h-px w-12 bg-line" />
            <span>Six disciplines, one studio</span>
          </span>
        </motion.div>
      </div>
    </section>
  )
}
