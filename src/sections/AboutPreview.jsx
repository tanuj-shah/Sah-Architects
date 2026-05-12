import { motion } from 'framer-motion'
import { fadeUp, slideInLeft, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import Picture from '../components/Picture'
import NestedCTA from '../components/NestedCTA'

export default function AboutPreview() {
  return (
    <section className="bg-bg-secondary py-section">
      <div className="container-editorial grid grid-cols-12 gap-x-6 gap-y-12">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="col-span-12 lg:col-span-6 relative"
        >
          {/* Double-Bezel image well */}
          <div
            className="relative bg-ink/[0.04] ring-1 ring-inset ring-ink/[0.06] p-1.5"
            style={{
              borderRadius: '2.25rem',
              boxShadow:
                '0 1px 0 rgba(255,255,255,0.6) inset, 0 30px 60px -32px rgba(31,41,55,0.18)',
            }}
          >
            <div
              className="relative overflow-hidden bg-bg-tertiary"
              style={{
                borderRadius: 'calc(2.25rem - 0.375rem)',
                aspectRatio: '4 / 5',
                boxShadow:
                  'inset 0 1px 1px rgba(255,255,255,0.18), inset 0 0 0 1px rgba(31,41,55,0.05)',
              }}
            >
              <motion.div
                className="absolute inset-0 h-full w-full"
                initial={{ scale: 1.06 }}
                whileInView={{ scale: 1 }}
                viewport={viewportOnce}
                transition={{ duration: 1.8, ease: easeCinema }}
              >
                <Picture
                  src="/img/Interior/jason-briscoe-UV81E0oXXWQ-unsplash.jpg"
                  alt="Soft interior light falling across a plastered wall and timber doorframe"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-full w-full object-cover"
                  pictureClassName="block h-full w-full"
                />
              </motion.div>
            </div>
          </div>

          {/* Floating studio card — second Double-Bezel, nested edge */}
          <div
            className="absolute -bottom-6 left-6 right-6 sm:-bottom-8 sm:-right-8 sm:left-auto sm:w-80 bg-ink/[0.04] ring-1 ring-inset ring-ink/[0.08] p-1.5"
            style={{
              borderRadius: '1.5rem',
              boxShadow:
                '0 1px 0 rgba(255,255,255,0.65) inset, 0 30px 60px -28px rgba(31,41,55,0.22)',
            }}
          >
            <div
              className="bg-bg-primary px-6 py-6"
              style={{
                borderRadius: 'calc(1.5rem - 0.375rem)',
                boxShadow:
                  'inset 0 1px 1px rgba(255,255,255,0.65), inset 0 -1px 0 rgba(31,41,55,0.03)',
              }}
            >
              <p className="eyebrow-accent mb-3">A small studio</p>
              <p className="font-serif text-xl leading-snug">
                Twelve years, four principals, fewer than ten projects each year.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8 flex flex-col justify-center pt-8 lg:pt-0">
          <SectionLabel index="03" label="The Studio" className="mb-7" />
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="font-serif text-display-md leading-[1.06] text-balance"
          >
            Architecture shaped by <span className="italic font-light">light, material</span> and the patience of time.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-7 max-w-md text-text-muted leading-relaxed"
          >
            Founded in Oslo in 2012, SAH is a Scandinavian practice working at the slow, careful intersection of architecture, interior and landscape. Every commission is led personally by a principal: from the first conversation to the last detail on site.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-10 flex flex-wrap items-center gap-6 sm:gap-8"
          >
            <NestedCTA to="/about" tone="dark">
              Read the full story
            </NestedCTA>
            <div className="hidden sm:flex items-baseline gap-3 text-[0.62rem] tracking-[0.32em] uppercase text-text-muted">
              <span className="font-serif font-medium text-ink text-2xl normal-case tracking-normal leading-none">
                12+
              </span>
              <span>Years in practice</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
