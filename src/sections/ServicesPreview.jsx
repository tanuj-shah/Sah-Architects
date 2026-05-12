import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { fadeUp, stagger, viewportOnce } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'

const services = [
  { num: '01', title: 'Architectural Design', tag: 'Concept · Schematic · Construction' },
  { num: '02', title: 'Interior Design', tag: 'Joinery · Light · Material' },
  { num: '03', title: 'Master Planning', tag: 'Urban · Civic · Phasing' },
  { num: '04', title: 'Renovation', tag: 'Heritage · Reuse · Transformation' },
  { num: '05', title: 'Landscape', tag: 'Site · Planting · Public Realm' },
  { num: '06', title: 'Visualisation', tag: 'Stills · Animation · Books' },
]

export default function ServicesPreview() {
  return (
    <section className="bg-bg-primary py-section">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-10 md:mb-12">
          <div className="col-span-12 md:col-span-5">
            <SectionLabel index="04" label="Practice" className="mb-7" />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="font-serif text-display-md leading-[1.06] text-balance"
            >
              A full architectural <span className="italic font-light">practice</span>.
            </motion.h2>
          </div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 md:col-span-5 md:col-start-8 flex items-end"
          >
            <p className="text-text-muted leading-relaxed max-w-md">
              Six interlocking disciplines, one method of working: slow, drawn by hand, present on every site. We accept only a small number of commissions each year.
            </p>
          </motion.div>
        </div>

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="divide-y divide-line/70 border-t border-line/70"
        >
          {services.map((s) => (
            <motion.li key={s.num} variants={fadeUp}>
              <Link
                to="/services"
                className="group grid grid-cols-12 items-center gap-x-6 py-6 sm:py-7 md:py-8 transition-colors duration-500"
              >
                <span className="col-span-12 sm:col-span-2 md:col-span-1 font-mono text-xs tracking-[0.28em] text-text-muted">
                  {s.num}
                </span>
                <span className="col-span-12 sm:col-span-9 md:col-span-6 font-serif text-xl sm:text-2xl md:text-4xl text-ink group-hover:text-accent transition-colors duration-500">
                  {s.title}
                </span>
                <span className="hidden md:block col-span-4 text-eyebrow uppercase text-text-muted">
                  {s.tag}
                </span>
                <span className="col-span-12 sm:col-span-1 justify-self-start sm:justify-self-end mt-2 sm:mt-0 text-text-faint group-hover:text-accent group-hover:translate-x-1 transition-all duration-500 ease-cinema">
                  →
                </span>
              </Link>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12"
        >
          <Link
            to="/services"
            className="link-underline text-eyebrow uppercase text-ink hover:text-accent transition-colors duration-300"
          >
            Read about our process <span aria-hidden>→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
